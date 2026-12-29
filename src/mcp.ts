// MCP (Model Context Protocol) server logic for PCBx2energy. Other AI apps (Claude, Cursor, ...) can design
// the circuit themselves and call these tools to validate it, lay it out, route it, run DRC, simulate it
// and get factory files. Pure functions; the HTTP wrapper lives in api/mcp.ts. Stateless: nothing is stored.
import { DESIGN_SCHEMA, normalizeDesign, systemPrompt } from './ai';
import { runDrc } from './drc';
import { runErc } from './erc';
import { buildFabPackage, FABS } from './export';
import { FOOTPRINTS, FOOTPRINT_IDS, getFootprint, registerCustomFootprints } from './footprints';
import { runDrcRuns } from './verify';
import { simulate, type SimInput, type SimSource } from './sim';
import { DEFAULT_SETTINGS, type Board, type Design, type FabId, type Settings } from './types';

export const MCP_VERSION = '1.0.0';
const MAX_JSON_CHARS = 600_000;
const MAX_COMPONENTS = 160;

export interface ToolResult { content: ({ type: 'text'; text: string } | { type: 'resource'; resource: { uri: string; mimeType: string; blob: string } })[]; isError?: boolean }

const ok = (data: unknown): ToolResult => ({ content: [{ type: 'text', text: typeof data === 'string' ? data : JSON.stringify(data, null, 2) }] });
const fail = (msg: string): ToolResult => ({ content: [{ type: 'text', text: msg }], isError: true });

const designArg = { type: 'object', description: 'A PCBx2energy design JSON. Call get_design_format first to see the exact format and rules.' } as const;

export const TOOLS = [
  {
    name: 'get_design_format',
    title: 'Get design format',
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    description: 'Returns the JSON Schema of a PCBx2energy design plus the design rules and the footprint catalog. Call this first, then write a design JSON and pass it to the other tools.',
    inputSchema: { type: 'object', properties: { include_catalog: { type: 'boolean', description: 'Include the full footprint catalog text (long). Default true.' } } },
  },
  {
    name: 'search_footprints',
    title: 'Search footprints',
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    description: 'Search the built-in footprint library (about 330 parts: passives, ICs, QFN/BGA, connectors, SD/RJ45/HDMI/FPC, relays, battery holders, SMA, ESP32/RP2040 modules...). Returns ids to use in a design.',
    inputSchema: { type: 'object', properties: { query: { type: 'string', description: 'Words to match in the id or description, e.g. "microsd", "usb-c", "qfn-40", "relay". Empty lists the first 60.' }, limit: { type: 'integer', minimum: 1, maximum: 100 } } },
  },
  {
    name: 'get_footprint',
    title: 'Get footprint details',
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    description: 'Full details of one footprint: description and pin functions, pad geometry, body size, aliases, whether its geometry is only nominal.',
    inputSchema: { type: 'object', properties: { id: { type: 'string' } }, required: ['id'] },
  },
  {
    name: 'check_design',
    title: 'Check design (ERC)',
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    description: 'Electrical rule check (ERC) of a design: missing decoupling caps, LED resistors, USB-C CC resistors, unconnected pins, unknown footprints or pins. Fast. Run it before build_pcb.',
    inputSchema: { type: 'object', properties: { design: designArg }, required: ['design'] },
  },
  {
    name: 'build_pcb',
    title: 'Build and route PCB',
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    description: 'Places, routes and design-rule-checks the board (several attempts, grows the board if needed). Returns board size, layer count, track/via counts, unrouted nets and DRC problems. Can take up to a minute for big boards.',
    inputSchema: { type: 'object', properties: { design: designArg, layers: { type: 'integer', enum: [0, 2, 4, 6, 8, 10], description: '0 = automatic (default).' }, runs: { type: 'integer', minimum: 1, maximum: 5, description: 'DRC attempts (default 3).' } }, required: ['design'] },
  },
  {
    name: 'simulate_power',
    title: 'Simulate power and heat',
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    description: 'DC power and thermal simulation of the built board: supply a voltage and current limit to a net or pin and get node voltages, per-part power/temperature/status (ok, warm, hot, overstress, failed, burst), trace heating and the failure cascade.',
    inputSchema: {
      type: 'object',
      properties: {
        design: designArg,
        sources: { type: 'array', items: { type: 'object', properties: { target: { type: 'string', description: 'Net name (e.g. VBUS) or REF.PIN' }, volts: { type: 'number' }, limitA: { type: 'number', description: 'Current limit in amps' } }, required: ['target', 'volts', 'limitA'] } },
        ambientC: { type: 'number' },
        closedSwitches: { type: 'array', items: { type: 'string' }, description: 'Refs of switches/buttons to treat as pressed.' },
        cascade: { type: 'boolean', description: 'Let failed parts take others down (default true).' },
      },
      required: ['design', 'sources'],
    },
  },
  {
    name: 'export_fab_package',
    title: 'Export factory files',
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    description: 'Builds the manufacturing files for JLCPCB, PCBWay or OSH Park: Gerber + drill files, BOM CSV, pick-and-place CSV and a README. Returns the BOM, pick-and-place and file list as text; set include_zip to also get the full ZIP as a base64 blob.',
    inputSchema: { type: 'object', properties: { design: designArg, fab: { type: 'string', enum: ['jlcpcb', 'pcbway', 'oshpark'] }, layers: { type: 'integer', enum: [0, 2, 4, 6, 8, 10] }, include_zip: { type: 'boolean' } }, required: ['design', 'fab'] },
  },
] as const;

function parseDesign(arg: unknown): Design {
  let d = arg;
  if (typeof d === 'string') {
    if (d.length > MAX_JSON_CHARS) throw new Error('Design JSON is too large.');
    try { d = JSON.parse(d); } catch { throw new Error('design is not valid JSON.'); }
  }
  if (!d || typeof d !== 'object') throw new Error('design must be a JSON object. Call get_design_format.');
  if (JSON.stringify(d).length > MAX_JSON_CHARS) throw new Error('Design JSON is too large.');
  const design = d as Design;
  if (!Array.isArray(design.components) || !Array.isArray(design.nets)) throw new Error('design needs "components" and "nets" arrays. Call get_design_format.');
  if (design.components.length > MAX_COMPONENTS) throw new Error(`Too many components (max ${MAX_COMPONENTS}).`);
  design.name ||= 'Untitled';
  design.description ||= '';
  design.board ??= { width: 0, height: 0, cornerRadius: 1 };
  return normalizeDesign(design);
}

function settingsFor(layers?: number): Settings {
  return { ...DEFAULT_SETTINGS, layers: ([0, 2, 4, 6, 8, 10].includes(layers ?? 0) ? layers ?? 0 : 0) as Settings['layers'] };
}

function boardSummary(board: Board, drcIssues: { kind: string; msg: string }[]) {
  const errs = drcIssues.filter((i) => i.kind !== 'warning');
  return {
    sizeMm: `${board.width.toFixed(1)} x ${board.height.toFixed(1)}`,
    layers: board.layers,
    parts: board.comps.length,
    tracks: board.tracks.length,
    vias: board.vias.length,
    unroutedNets: board.unrouted,
    drcErrors: errs.length,
    drcProblems: errs.slice(0, 20).map((i) => `${i.kind}: ${i.msg}`),
    warnings: drcIssues.filter((i) => i.kind === 'warning').slice(0, 10).map((i) => i.msg),
    routeLog: board.routeLog.slice(-6),
  };
}

export async function callTool(name: string, args: Record<string, unknown> = {}): Promise<ToolResult> {
  try {
    switch (name) {
      case 'get_design_format': {
        const cat = args.include_catalog === false ? '' : `\n\n=== DESIGN RULES + FOOTPRINT CATALOG ===\n${systemPrompt()}`;
        return ok(`JSON Schema of a design (additionalProperties false; give every required key, use empty arrays/strings when nothing applies):\n${JSON.stringify(DESIGN_SCHEMA)}${cat}`);
      }
      case 'search_footprints': {
        const q = String(args.query ?? '').toLowerCase().trim();
        const limit = Math.min(100, Math.max(1, Number(args.limit) || 60));
        const words = q.split(/\s+/).filter(Boolean);
        const hits = FOOTPRINT_IDS.filter((id) => {
          const f = FOOTPRINTS[id];
          const hay = `${id} ${f.description}`.toLowerCase();
          return words.every((w) => hay.includes(w));
        }).slice(0, limit).map((id) => ({ id, pins: FOOTPRINTS[id].pinCount, mount: FOOTPRINTS[id].mount, nominalGeometry: !!FOOTPRINTS[id].approx, description: FOOTPRINTS[id].description }));
        return ok({ total: hits.length, footprints: hits, note: 'Nothing fits? Define your own in the design under "customFootprints" (see get_design_format).' });
      }
      case 'get_footprint': {
        const f = getFootprint(String(args.id ?? ''));
        if (!f) return fail(`No footprint "${args.id}". Use search_footprints.`);
        return ok({ id: f.id, description: f.description, mount: f.mount, edge: f.edge ?? null, pinCount: f.pinCount, nominalGeometry: !!f.approx, aliases: f.aliases ?? {}, bridgedPins: f.bridgedPins ?? [], body: f.body, courtyard: f.courtyard, pads: f.pads });
      }
      case 'check_design': {
        const d = parseDesign(args.design);
        const issues = runErc(d);
        const errors = issues.filter((i) => i.severity === 'error');
        return ok({ ok: errors.length === 0, errors: errors.map((i) => i.msg), warnings: issues.filter((i) => i.severity === 'warn').map((i) => i.msg), components: d.components.length, nets: d.nets.length });
      }
      case 'build_pcb': {
        const d = parseDesign(args.design);
        const runs = Math.min(5, Math.max(1, Number(args.runs) || 3));
        const r = runDrcRuns(d, settingsFor(Number(args.layers) || 0), runs);
        const all = runDrc(r.board);
        return ok({ ok: r.issues.length === 0, ...boardSummary(r.board, all), attempts: r.runs.map((x) => ({ run: x.run, errors: x.errors, size: x.boardSize, ms: x.ms })) });
      }
      case 'simulate_power': {
        const d = parseDesign(args.design);
        const srcIn = Array.isArray(args.sources) ? args.sources : [];
        if (!srcIn.length) return fail('Give at least one source: {target, volts, limitA}.');
        const sources: SimSource[] = srcIn.slice(0, 8).map((s: Record<string, unknown>, i) => ({ id: `s${i + 1}`, target: String(s.target ?? ''), volts: Number(s.volts) || 0, limitA: Number(s.limitA) || 1, enabled: true }));
        const input: SimInput = { sources, ambientC: Number.isFinite(Number(args.ambientC)) ? Number(args.ambientC) : 25, closedSwitches: Array.isArray(args.closedSwitches) ? args.closedSwitches.map(String) : [], cascade: args.cascade !== false };
        const board = runDrcRuns(d, settingsFor(0), 2).board;
        const r = simulate(board, input);
        if (!r.ok) return fail(r.error ?? 'Simulation failed.');
        return ok({
          totalPowerW: +r.totalW.toFixed(3), boardRiseC: +r.boardRiseC.toFixed(1), maxBoardC: +r.maxBoardC.toFixed(1), cascadeRounds: r.cascadeRounds,
          events: r.events.slice(0, 30),
          sources: r.sources.map((s) => ({ net: s.net, setV: s.volts, actualV: +s.vActual.toFixed(3), amps: +s.iA.toFixed(4), limited: s.limited, watts: +s.pW.toFixed(3) })),
          nodeVoltages: Object.fromEntries(Object.entries(r.netV).map(([k, v]) => [k, +v.toFixed(3)])),
          parts: r.comps.filter((c) => c.status !== 'off').map((c) => ({ ref: c.ref, kind: c.kind, status: c.status, volts: +c.vAcross.toFixed(2), amps: +c.i.toFixed(4), watts: +c.p.toFixed(4), tempC: +c.tempC.toFixed(1), maxTempC: c.maxTempC, notes: c.messages.slice(0, 3) })),
          hotTraces: r.tracks.filter((t) => t.status !== 'ok' && t.status !== 'off').slice(0, 10).map((t) => ({ net: t.net, amps: +t.iA.toFixed(3), riseC: +t.dT.toFixed(1), status: t.status })),
        });
      }
      case 'export_fab_package': {
        const fab = String(args.fab ?? '') as FabId;
        if (!(fab in FABS)) return fail('fab must be jlcpcb, pcbway or oshpark.');
        const d = parseDesign(args.design);
        const r = runDrcRuns(d, settingsFor(Number(args.layers) || 0), 3);
        if (r.issues.length) return fail(`The board still has ${r.issues.length} DRC problem(s), so no files were produced:\n${r.issues.slice(0, 10).map((i) => `${i.kind}: ${i.msg}`).join('\n')}\nFix the design (or use a bigger board / more layers) and try again.`);
        if (fab === 'oshpark' && r.board.layers > 4) return fail('OSH Park only builds 2 and 4 layer boards. Use layers 2 or 4, or choose jlcpcb/pcbway.');
        const pkg = await buildFabPackage(r.board, fab);
        const text = (f: { content: string | Uint8Array }) => (typeof f.content === 'string' ? f.content : new TextDecoder().decode(f.content));
        const out: ToolResult = { content: [{ type: 'text', text: JSON.stringify({ ok: true, ...boardSummary(r.board, runDrc(r.board)), files: [pkg.gerberZip.name, pkg.bom.name, pkg.pnp.name, pkg.readme.name, pkg.all.name], zipBytes: (pkg.all.content as Uint8Array).length }, null, 2) },
          { type: 'text', text: `--- ${pkg.bom.name} ---\n${text(pkg.bom)}` }, { type: 'text', text: `--- ${pkg.pnp.name} ---\n${text(pkg.pnp)}` }, { type: 'text', text: `--- ${pkg.readme.name} ---\n${text(pkg.readme)}` }] };
        if (args.include_zip) out.content.push({ type: 'resource', resource: { uri: `pcbx2energy://export/${pkg.all.name}`, mimeType: 'application/zip', blob: Buffer.from(pkg.all.content as Uint8Array).toString('base64') } });
        return out;
      }
      default:
        return fail(`Unknown tool "${name}".`);
    }
  } catch (e) {
    return fail((e as Error).message || String(e));
  } finally {
    registerCustomFootprints([]);
  }
}

// ---------------- JSON-RPC over HTTP (Streamable HTTP, stateless, JSON responses) ----------------
const SUPPORTED = ['2025-06-18', '2025-03-26', '2024-11-05'];

interface Rpc { jsonrpc?: string; id?: string | number | null; method?: string; params?: Record<string, unknown> }

export async function handleRpc(msg: Rpc): Promise<object | null> {
  const id = msg.id ?? null;
  const reply = (result: unknown) => ({ jsonrpc: '2.0', id, result });
  const error = (code: number, message: string) => ({ jsonrpc: '2.0', id, error: { code, message } });
  if (msg.id === undefined || msg.id === null) return null; // notification: no response
  switch (msg.method) {
    case 'initialize': {
      const want = String(msg.params?.protocolVersion ?? '');
      return reply({
        protocolVersion: SUPPORTED.includes(want) ? want : SUPPORTED[0],
        capabilities: { tools: { listChanged: false } },
        serverInfo: { name: 'pcbx2energy', title: 'PCBx2energy PCB design', version: MCP_VERSION },
        instructions: 'Design a circuit as JSON (call get_design_format first), then check_design, build_pcb, optionally simulate_power, and export_fab_package for JLCPCB/PCBWay/OSH Park files.',
      });
    }
    case 'ping': return reply({});
    case 'tools/list': return reply({ tools: TOOLS });
    case 'tools/call': {
      const name = String(msg.params?.name ?? '');
      if (!TOOLS.some((t) => t.name === name)) return error(-32602, `Unknown tool: ${name}`);
      return reply(await callTool(name, (msg.params?.arguments as Record<string, unknown>) ?? {}));
    }
    case 'resources/list': return reply({ resources: [] });
    case 'prompts/list': return reply({ prompts: [] });
    default: return error(-32601, `Method not found: ${msg.method}`);
  }
}
