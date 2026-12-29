import { describe, it, expect } from 'vitest';
import { handleRpc, callTool, TOOLS } from '../src/mcp';
import { offlineDesign } from '../src/templates';

const text = (r: { content: { type: string; text?: string }[] }) => r.content.filter((c) => c.type === 'text').map((c) => c.text).join('\n');
const call = async (name: string, args: Record<string, unknown>) => {
  const res = (await handleRpc({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name, arguments: args } })) as { result: Awaited<ReturnType<typeof callTool>> };
  return res.result;
};

describe('MCP server', () => {
  const led = offlineDesign('LED board').design;

  it('speaks the protocol', async () => {
    const init = (await handleRpc({ jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-03-26', capabilities: {}, clientInfo: { name: 't', version: '1' } } })) as any;
    expect(init.result.protocolVersion).toBe('2025-03-26');
    expect(init.result.serverInfo.name).toBe('pcbx2energy');
    expect(init.result.capabilities.tools).toBeTruthy();
    expect(await handleRpc({ jsonrpc: '2.0', method: 'notifications/initialized' })).toBeNull();
    const list = (await handleRpc({ jsonrpc: '2.0', id: 2, method: 'tools/list' })) as any;
    expect(list.result.tools.map((t: any) => t.name)).toEqual(TOOLS.map((t) => t.name));
    for (const t of list.result.tools) expect(t.inputSchema.type).toBe('object');
    expect(((await handleRpc({ jsonrpc: '2.0', id: 3, method: 'nope' })) as any).error.code).toBe(-32601);
    expect(((await handleRpc({ jsonrpc: '2.0', id: 4, method: 'tools/call', params: { name: 'zzz' } })) as any).error.code).toBe(-32602);
  });

  it('declares read-only annotations and titles on every tool', () => {
    for (const tool of TOOLS) {
      expect(tool.title.length).toBeGreaterThan(3);
      expect(tool.annotations).toEqual({ readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false });
    }
  });

  it('searches and describes footprints', async () => {
    const r = await call('search_footprints', { query: 'microsd' });
    expect(text(r)).toContain('microSD_Hirose_DM3AT');
    const f = await call('get_footprint', { id: 'ESP32-C6-MINI-1' });
    expect(JSON.parse(text(f)).pads.length).toBeGreaterThan(30);
    expect((await call('get_footprint', { id: 'nope' })).isError).toBe(true);
  });

  it('returns the design format', async () => {
    const r = text(await call('get_design_format', { include_catalog: false }));
    expect(r).toContain('customFootprints');
    expect(r).not.toContain('FOOTPRINT CATALOG');
  });

  it('checks, builds, simulates and exports a design', async () => {
    const chk = JSON.parse(text(await call('check_design', { design: led })));
    expect(chk.ok).toBe(true);
    const built = JSON.parse(text(await call('build_pcb', { design: led, runs: 2 })));
    expect(built.ok).toBe(true);
    expect(built.tracks).toBeGreaterThan(0);
    const sim = JSON.parse(text(await call('simulate_power', { design: led, sources: [{ target: 'VCC', volts: 5, limitA: 1 }] })));
    expect(sim.sources[0].net).toBe('VCC');
    expect(sim.parts.length).toBeGreaterThan(0);
    const ex = await call('export_fab_package', { design: led, fab: 'jlcpcb', include_zip: true });
    expect(ex.isError).toBeUndefined();
    expect(text(ex)).toContain('Designator');
    const blob = ex.content.find((c) => c.type === 'resource') as any;
    expect(blob.resource.mimeType).toBe('application/zip');
    expect(Buffer.from(blob.resource.blob, 'base64').subarray(0, 2).toString()).toBe('PK');
  }, 60_000);

  it('rejects bad input without throwing', async () => {
    expect((await call('check_design', { design: 'not json' })).isError).toBe(true);
    expect((await call('check_design', { design: { components: [] } })).isError).toBe(true);
    expect((await call('export_fab_package', { design: led, fab: 'x' })).isError).toBe(true);
    expect((await call('simulate_power', { design: led, sources: [] })).isError).toBe(true);
  });

  it('supports AI-created footprints inside a design', async () => {
    const d = {
      ...led,
      customFootprints: [{ id: 'T_PAD2', description: 'two-pad test part', mount: 'smd', edge: '', bodyKind: 'box', bodyW: 3, bodyH: 2, bodyZ: 1, bodyColor: '', courtyardW: 0, courtyardH: 0, bridgedPins: [],
        pads: [{ pin: '1', name: 'A', x: -1, y: 0, w: 1, h: 1, shape: 'rect', type: 'smd', drill: 0, slotW: 0, slotH: 0 }, { pin: '2', name: 'B', x: 1, y: 0, w: 1, h: 1, shape: 'rect', type: 'smd', drill: 0, slotW: 0, slotH: 0 }] }],
    };
    const chk = JSON.parse(text(await call('check_design', { design: d })));
    expect(chk.components).toBe(led.components.length);
  });
});
