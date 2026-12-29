#!/usr/bin/env python3
"""Generates public/docs, public/privacy and public/support (static pages for the MCP directory listing).

Support contact: by default the public GitHub Issues page. To show an email address instead, pass it when you
run the script (it is never stored in this repository):

    SUPPORT_EMAIL=you@example.com python3 tools/gen_legal_pages.py
"""
import os
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
EMAIL = os.environ.get('SUPPORT_EMAIL', '').strip()
if EMAIL and not re.fullmatch(r'[^@\s<>"\']+@[^@\s<>"\']+\.[^@\s<>"\']+', EMAIL):
    sys.exit('SUPPORT_EMAIL does not look like an email address.')
ISSUES = 'https://github.com/viren-robot/PCBx2energy/issues'

UPDATED = 'Last updated 29 December 2026'
SITE = 'https://pcbx2energy.vercel.app'

STYLE = """<style>
:root{color-scheme:light dark;--bg:#f3f4f9;--panel:#fff;--text:#151922;--muted:#5d6678;--brand:#6a4cf5;--line:#e0e4ee;--code:#eef0f8}
@media(prefers-color-scheme:dark){:root{--bg:#0a0c10;--panel:#11141b;--text:#e9ecf3;--muted:#9aa3b8;--brand:#9d86ff;--line:#252b38;--code:#1a1f2b}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--text);font:16px/1.6 system-ui,-apple-system,Segoe UI,sans-serif}
main{max-width:780px;margin:0 auto;padding:28px 18px 64px}header{display:flex;gap:14px;align-items:center;flex-wrap:wrap;margin-bottom:8px}
header a{color:var(--muted);text-decoration:none;font-size:14px}header a:hover{color:var(--brand)}header .logo{font-weight:700;color:var(--text);font-size:18px;margin-right:auto}
h1{font-size:30px;margin:18px 0 6px}h2{font-size:21px;margin:34px 0 8px}h3{font-size:16px;margin:20px 0 4px}.muted{color:var(--muted);font-size:14px}
a{color:var(--brand)}code,pre{background:var(--code);border-radius:8px;font:13.5px ui-monospace,Consolas,monospace}code{padding:2px 6px;word-break:break-all}pre{padding:14px;overflow-x:auto}pre code{padding:0;background:none;word-break:normal}
.card{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:16px 18px;margin:12px 0}table{border-collapse:collapse;width:100%;font-size:15px}td,th{border-bottom:1px solid var(--line);padding:8px 10px;text-align:left;vertical-align:top}th{color:var(--muted);font-weight:600}
</style>"""

NAV = '<header><span class="logo">PCBx2energy</span><a href="/">App</a><a href="/docs/">Docs</a><a href="/privacy/">Privacy</a><a href="/support/">Support</a></header>'


def page(path: str, title: str, desc: str, body: str) -> str:
    return (f'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
            f'<title>{title}</title><meta name="description" content="{desc}"><link rel="canonical" href="{SITE}{path}">{STYLE}</head>'
            f'<body><main>{NAV}{body}</main></body></html>')


DOCS = f"""
<h1>PCBx2energy MCP server</h1>
<p class="muted">{UPDATED}</p>
<p>PCBx2energy is a text-to-PCB tool. This MCP server lets an AI app (Claude, Claude Code, Cursor and others) use its engine: your AI app writes the circuit as JSON, and the server checks it, lays out and routes the board, simulates power and heat, and builds the factory files.</p>

<h2>Connect</h2>
<div class="card"><h3>Server address</h3><p><code>{SITE}/api/mcp</code> (Streamable HTTP, OAuth 2.1)</p></div>
<h3>Claude (claude.ai or the desktop app)</h3>
<ol><li>Open Settings, then Connectors, then Add custom connector.</li><li>Enter the server address above. Leave the OAuth client ID and secret empty.</li><li>A page opens asking whether to connect the app to PCBx2energy. Click <b>Allow</b>.</li></ol>
<h3>Claude Code</h3>
<pre><code>claude mcp add --transport http pcbx2energy {SITE}/api/mcp</code></pre>
<p>Then start <code>claude</code>, type <code>/mcp</code>, choose pcbx2energy and approve the connection.</p>
<h3>Other apps</h3>
<p>Add a remote MCP server with the address above. The server supports OAuth with dynamic client registration and PKCE.</p>

<h2>Typical workflow</h2>
<ol><li><code>get_design_format</code> to learn the design JSON format and rules.</li><li>Write the design (parts, footprints, nets).</li><li><code>check_design</code> to find electrical mistakes.</li><li><code>build_pcb</code> to place, route and design-rule-check the board.</li><li>Optionally <code>simulate_power</code>.</li><li><code>export_fab_package</code> to get the files for JLCPCB, PCBWay or OSH Park.</li></ol>

<h2>Tools</h2>
<table><tr><th>Tool</th><th>What it does</th></tr>
<tr><td><code>get_design_format</code></td><td>Returns the JSON Schema of a design, the design rules and the footprint catalog.</td></tr>
<tr><td><code>search_footprints</code></td><td>Searches the built-in library of about 330 footprints by words in the name or description.</td></tr>
<tr><td><code>get_footprint</code></td><td>Pin functions, pad geometry, body size and aliases of one footprint, and whether its geometry is only nominal.</td></tr>
<tr><td><code>check_design</code></td><td>Electrical rule check: decoupling capacitors, LED resistors, USB-C resistors, unconnected pins, unknown footprints or pins.</td></tr>
<tr><td><code>build_pcb</code></td><td>Places and routes the board on 2 to 10 layers (automatic or chosen) and runs design-rule checks. Returns size, layers, tracks, vias, unrouted nets and problems.</td></tr>
<tr><td><code>simulate_power</code></td><td>DC power and thermal simulation. You give voltage and current limits for nets or pins; it returns node voltages, per-part power, temperature and status, trace heating and the failure cascade.</td></tr>
<tr><td><code>export_fab_package</code></td><td>Gerber and drill files, BOM CSV, pick-and-place CSV and README for the chosen factory. The BOM, pick-and-place and README come back as text; set <code>include_zip</code> for the full ZIP as a base64 blob.</td></tr></table>

<h2>Custom footprints</h2>
<p>If the library has no footprint for a part, put your own in the design under <code>customFootprints</code> (pads, pin names, body size). They are used for that design only. <code>get_design_format</code> shows the exact fields.</p>

<h2>Limits and notes</h2>
<ul><li>Designs up to 160 components and about 600 KB of JSON. Building a large board can take up to a minute.</li><li>Footprints and custom footprints marked as nominal use typical datasheet dimensions. Compare them with the exact part's datasheet before ordering boards.</li><li>Simulation results are estimates, not a substitute for lab testing.</li><li>Access tokens last one hour and refresh automatically.</li></ul>

<h2>Help</h2>
<p>See <a href="/support/">Support</a>. How your data is handled: <a href="/privacy/">Privacy policy</a>.</p>
"""

PRIVACY = f"""
<h1>Privacy policy</h1>
<p class="muted">{UPDATED}. Applies to the PCBx2energy website at pcbx2energy.vercel.app and its MCP server at /api/mcp.</p>

<h2>The MCP server</h2>
<ul><li><b>Designs are not stored.</b> Circuit designs and other tool inputs you send are processed in memory to produce the result and are not saved by us.</li>
<li><b>No account is needed.</b> You approve a connection on a consent page. The access and refresh tokens are signed codes that the server does not keep a copy of.</li>
<li><b>Technical logs.</b> Our hosting provider (Vercel) keeps standard request logs such as time, address and size of requests. We do not add the content of your designs to them on purpose.</li></ul>

<h2>The website</h2>
<ul><li><b>Sign-in.</b> You sign in with your email address through a link we send you. Sign-in is handled by Supabase, which stores your email address and sign-in records.</li>
<li><b>Saved designs.</b> If you press save, the design is stored in our Supabase database under your account. Only you can read it. Site administrators can see all saved designs. You can delete your designs in the app.</li>
<li><b>AI keys.</b> API keys you add are stored only in your own browser. They are sent only to the AI company you chose (Anthropic, OpenAI, Google, Meta, NVIDIA or OpenRouter) to make your design requests. For NVIDIA, requests pass once through this site's relay, which does not store them.</li>
<li><b>Your prompts and designs.</b> When you use your own AI key, your description and design are sent to that AI company under its own terms and privacy policy.</li>
<li><b>No ads and no selling of data.</b> We do not sell your data or use it for advertising.</li></ul>

<h2>Services we rely on</h2>
<p>Vercel (hosting), Supabase (sign-in and saved designs), and the email service used to send sign-in links. Each processes data as needed to provide that service.</p>

<h2>Your choices</h2>
<p>You can ask us to delete your account and saved designs, or ask any privacy question, through the <a href="/support/">support contact</a>.</p>

<h2>Changes</h2>
<p>If this policy changes, the date above changes with it.</p>
"""

CONTACT = (f'<p>Email: <a href="mailto:{EMAIL}">{EMAIL}</a></p>' if EMAIL else '') + f'<p>Report a problem or ask a question: <a href="{ISSUES}">open an issue on GitHub</a> (free GitHub account needed).</p>'

SUPPORT = f"""
<h1>Support</h1>
<div class="card">{CONTACT}<p class="muted">Please include what you were doing, what you expected, and what happened. Do not post passwords, API keys or private designs.</p></div>

<h2>Common problems</h2>
<h3>The connector says it could not register or sign in</h3>
<p>Use the full address <code>{SITE}/api/mcp</code> (ending in <code>/api/mcp</code>) and leave the OAuth client ID and secret empty.</p>
<h3>The sign-in link email does not arrive</h3>
<p>Check spam. Only request one link, because email sending is rate limited. Try again after a few minutes.</p>
<h3>build_pcb says the board has problems</h3>
<p>Read the listed problems, fix the design (or allow more layers) and try again. A bigger board or more layers usually helps.</p>
<h3>A footprint looks wrong</h3>
<p>Footprints marked nominal use typical dimensions. Compare with the datasheet, or define your own under <code>customFootprints</code>.</p>

<h2>More</h2>
<p><a href="/docs/">Documentation</a> · <a href="/privacy/">Privacy policy</a></p>
"""

PAGES = [
    ('docs', '/docs/', 'PCBx2energy MCP documentation', 'How to connect PCBx2energy to Claude and other MCP apps, and what each tool does.', DOCS),
    ('privacy', '/privacy/', 'PCBx2energy privacy policy', 'What PCBx2energy and its MCP server do with your data.', PRIVACY),
    ('support', '/support/', 'PCBx2energy support', 'How to get help with PCBx2energy and its MCP server.', SUPPORT),
]

for name, path, title, desc, body in PAGES:
    d = ROOT / 'public' / name
    d.mkdir(parents=True, exist_ok=True)
    (d / 'index.html').write_text(page(path, title, desc, body), encoding='utf-8')

sm = ROOT / 'public' / 'sitemap.xml'
text = sm.read_text(encoding='utf-8')
for _, path, *_ in PAGES:
    loc = f'<loc>{SITE}{path}</loc>'
    if loc not in text:
        text = text.replace('</urlset>', f'  <url>{loc}</url>\n</urlset>')
sm.write_text(text, encoding='utf-8')

idx = ROOT / 'index.html'
h = idx.read_text(encoding='utf-8')
old = '<div class="auth-foot"><button class="ghost sm" id="a-theme" type="button">◐ Light / dark</button></div>'
if old in h:
    h = h.replace(old, '<div class="auth-foot"><button class="ghost sm" id="a-theme" type="button">◐ Light / dark</button> <a class="muted small" href="/docs/">Docs</a> · <a class="muted small" href="/privacy/">Privacy</a> · <a class="muted small" href="/support/">Support</a></div>')
    idx.write_text(h, encoding='utf-8')

print('Wrote public/docs, public/privacy, public/support, sitemap and sign-in footer links.')
