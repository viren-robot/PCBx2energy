// The 5-step "Add an AI key" wizard: 1 key, 2 brand, 3 model, 4 name, 5 verify.
import { MODELS, verifyKey } from './ai';
import { PROVIDERS, PROVIDER_IDS, detectProvider, isChatModel, listModels, maskKey, type ProviderId } from './providers';
import { newId, type StoredKey } from './keys';

const STEPS = ['Key', 'Brand', 'Model', 'Name', 'Verify'];
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));

/** Opens the wizard. Resolves with the saved key (already verified) or null if the user cancelled. */
export function openKeyWizard(existingNames: string[]): Promise<StoredKey | null> {
  const dlg = document.getElementById('keywiz') as HTMLDialogElement;
  return new Promise((resolve) => {
    let step = 1;
    let key = '';
    let provider: ProviderId | '' = '';
    let model = '';
    let name = '';
    let nameTouched = false;
    let models: string[] = [];
    let modelsState: 'idle' | 'loading' | 'ok' | 'failed' = 'idle';
    let modelsFor = '';
    let result: StoredKey | null = null;
    let verify: { state: 'idle' | 'running' | 'ok' | 'fail'; msg: string; steps: string[] } = { state: 'idle', msg: '', steps: [] };
    let abort: AbortController | null = null;

    const defaultName = () => {
      const base = provider ? PROVIDERS[provider].label.replace(/ \(.*\)/, '') : 'AI';
      let n = `${base} key`, i = 2;
      while (existingNames.includes(n)) n = `${base} key ${i++}`;
      return n;
    };

    const stepper = () => `<ol class="wiz-steps">${STEPS.map((s, i) => `<li class="${i + 1 === step ? 'on' : i + 1 < step ? 'done' : ''}"><span>${i + 1 < step ? '✓' : i + 1}</span>${s}</li>`).join('')}</ol>`;

    const body = (): string => {
      if (step === 1) return `
        <h4>Step 1 · Paste your API key</h4>
        <p class="muted small">It stays in this browser. It is only sent to the AI company you choose next${' '}(NVIDIA calls are relayed once through this site and never stored).</p>
        <div class="wiz-keyrow"><input id="wz-key" type="password" autocomplete="off" spellcheck="false" placeholder="sk-ant-…  sk-or-…  sk-proj-…  nvapi-…  AIza…" value="${esc(key)}" /><button type="button" class="ghost" id="wz-show">Show</button></div>
        <p class="muted small">No key yet? ${PROVIDER_IDS.map((id) => `<a href="${PROVIDERS[id].keyUrl}" target="_blank" rel="noopener">${esc(PROVIDERS[id].label.replace(/ \(.*\)/, ''))}</a>`).join(' · ')}</p>`;
      if (step === 2) {
        const guess = detectProvider(key);
        return `
        <h4>Step 2 · Choose the brand</h4>
        ${guess ? `<p class="muted small">This key looks like it belongs to <b>${esc(PROVIDERS[guess].label)}</b>.</p>` : '<p class="muted small">Pick the company this key belongs to.</p>'}
        <div class="brand-grid">${PROVIDER_IDS.map((id) => `<button type="button" class="brand-card ${provider === id ? 'on' : ''}" data-brand="${id}"><b>${esc(PROVIDERS[id].label)}</b><span>${esc(PROVIDERS[id].blurb)}</span></button>`).join('')}</div>
        ${provider && guess && guess !== provider ? `<p class="amsg warn">Heads up: this key looks like it belongs to ${esc(PROVIDERS[guess].label)}, not ${esc(PROVIDERS[provider].label)}. Verification will tell.</p>` : ''}`;
      }
      if (step === 3) {
        const p = PROVIDERS[provider as ProviderId];
        if (p.chooseModel) {
          const q = (document.getElementById('wz-q') as HTMLInputElement | null)?.value ?? '';
          const list = (modelsState === 'ok' && models.length ? models.map((id) => ({ id, label: id })) : p.defaults).filter((m) => !q || m.id.toLowerCase().includes(q.toLowerCase()));
          return `
          <h4>Step 3 · Choose the model</h4>
          <p class="muted small">${modelsState === 'loading' ? 'Loading the models your key can use…' : modelsState === 'ok' ? `${models.length} models available to this key.` : 'Could not load the live list, showing popular choices. You can type any model ID below.'}</p>
          <input id="wz-q" type="search" placeholder="Search models…" value="${esc(q)}" />
          <div class="model-list">${list.slice(0, 200).map((m) => `<button type="button" class="model-row ${model === m.id ? 'on' : ''}" data-model="${esc(m.id)}">${esc(m.id)}</button>`).join('') || '<div class="muted small" style="padding:8px">No match.</div>'}</div>
          <label class="wiz-lbl">Or type a model ID<input id="wz-model" type="text" value="${esc(model)}" placeholder="vendor/model-name" spellcheck="false" /></label>`;
        }
        const def = provider === 'anthropic' ? MODELS[0].label : 'its best available model';
        return `
          <h4>Step 3 · Model</h4>
          <p>No choice needed: ${esc(p.label)} will use <b>${esc(model ? model : def)}</b>${model ? '' : ' (picked automatically when the key is verified)'}.</p>
          <details class="wiz-adv"><summary>Advanced: use a specific model</summary>
            ${provider === 'anthropic'
              ? `<select id="wz-model-sel">${MODELS.map((m) => `<option value="${m.id}" ${m.id === (model || MODELS[0].id) ? 'selected' : ''}>${esc(m.label)}</option>`).join('')}</select>`
              : `<input id="wz-model" type="text" value="${esc(model)}" placeholder="leave empty for automatic" spellcheck="false" />`}
          </details>`;
      }
      if (step === 4) return `
        <h4>Step 4 · Name this key</h4>
        <p class="muted small">So you can tell your keys apart later, for example “Work OpenRouter”.</p>
        <input id="wz-name" type="text" maxlength="40" value="${esc(name)}" />`;
      const p = PROVIDERS[provider as ProviderId];
      return `
        <h4>Step 5 · Verify the key</h4>
        <div class="wiz-summary"><div><span>Name</span><b>${esc(name)}</b></div><div><span>Brand</span><b>${esc(p.label)}</b></div><div><span>Model</span><b>${esc(model || (provider === 'anthropic' ? MODELS[0].id : 'automatic'))}</b></div><div><span>Key</span><b>${esc(maskKey(key))}</b></div></div>
        <div class="wiz-verify ${verify.state}">${verify.state === 'idle' ? 'Press “Verify & save”. The app will contact the provider and send one tiny test message.' : verify.state === 'running' ? `<span class="spin"></span> ${esc(verify.steps[verify.steps.length - 1] ?? 'Working…')}` : verify.state === 'ok' ? `✓ ${esc(verify.msg)}` : `✖ ${esc(verify.msg)}`}</div>`;
    };

    const canNext = () => (step === 1 ? key.trim().length >= 8 : step === 2 ? !!provider : step === 3 ? !PROVIDERS[provider as ProviderId].chooseModel || model.trim().length > 0 : step === 4 ? name.trim().length > 0 : false);

    const render = () => {
      const last = step === 5;
      dlg.innerHTML = `
        <div class="modal-head"><h3>Add an AI key</h3><button type="button" class="ghost" id="wz-x" aria-label="Close">✕</button></div>
        <div class="wiz">
          ${stepper()}
          <div class="wiz-body">${body()}</div>
          <div class="row wiz-foot">
            ${step > 1 && verify.state !== 'ok' ? '<button type="button" class="ghost" id="wz-back">← Back</button>' : '<span></span>'}
            <span class="grow"></span>
            ${verify.state === 'ok' ? '<button type="button" class="primary" id="wz-done">Done</button>'
              : last ? `<button type="button" class="primary" id="wz-verify" ${verify.state === 'running' ? 'disabled' : ''}>${verify.state === 'running' ? 'Verifying…' : verify.state === 'fail' ? 'Try again' : 'Verify & save'}</button>`
              : `<button type="button" class="primary" id="wz-next" ${canNext() ? '' : 'disabled'}>Next →</button>`}
          </div>
        </div>`;
      wire();
    };

    const loadModels = async () => {
      const p = PROVIDERS[provider as ProviderId];
      if (!p.chooseModel || (modelsFor === `${provider}|${key}` && modelsState !== 'idle')) return;
      modelsFor = `${provider}|${key}`; modelsState = 'loading'; models = [];
      render();
      try { models = (await listModels(p, key)).filter(isChatModel); modelsState = models.length ? 'ok' : 'failed'; } catch { modelsState = 'failed'; }
      if (step === 3) render();
    };

    const finish = (v: StoredKey | null) => { abort?.abort(); dlg.removeEventListener('close', onClose); if (dlg.open) dlg.close(); resolve(v); };
    const onClose = () => { abort?.abort(); resolve(result); };

    const go = (n: number) => {
      step = n;
      if (step === 2 && !provider) provider = detectProvider(key) ?? '';
      if (step === 3 && provider) { if (!PROVIDERS[provider].chooseModel && provider !== 'anthropic' && model && !modelsFor) { /* keep typed */ } void loadModels(); }
      if (step === 4 && !nameTouched) name = defaultName();
      verify = { state: 'idle', msg: '', steps: [] };
      render();
    };

    const doVerify = async () => {
      abort = new AbortController();
      verify = { state: 'running', msg: '', steps: ['Starting…'] };
      render();
      const r = await verifyKey(provider as ProviderId, key.trim(), model, { signal: abort.signal, onStep: (m) => { verify.steps.push(m); const el = dlg.querySelector('.wiz-verify'); if (el) el.innerHTML = `<span class="spin"></span> ${esc(m)}`; } });
      if (abort.signal.aborted) return;
      if (r.ok) {
        result = { id: newId(), name: name.trim(), provider: provider as ProviderId, key: key.trim(), model: r.model, created: Date.now() };
        verify = { state: 'ok', msg: `Verified. “${name.trim()}” works with ${r.model} and is now your active key.`, steps: [] };
      } else verify = { state: 'fail', msg: r.error ?? 'The key could not be verified.', steps: [] };
      render();
    };

    function wire() {
      const $ = <T extends HTMLElement>(id: string) => dlg.querySelector<T>(`#${id}`);
      $('wz-x')!.onclick = () => finish(result);
      $('wz-back')?.addEventListener('click', () => go(step - 1));
      $('wz-next')?.addEventListener('click', () => go(step + 1));
      $('wz-done')?.addEventListener('click', () => finish(result));
      $('wz-verify')?.addEventListener('click', () => void doVerify());
      const keyEl = $<HTMLInputElement>('wz-key');
      if (keyEl) {
        keyEl.oninput = () => { key = keyEl.value; provider = ''; modelsFor = ''; modelsState = 'idle'; $<HTMLButtonElement>('wz-next')!.disabled = !canNext(); };
        keyEl.onkeydown = (e) => { if (e.key === 'Enter' && canNext()) go(2); };
        $('wz-show')!.onclick = () => { keyEl.type = keyEl.type === 'password' ? 'text' : 'password'; $('wz-show')!.textContent = keyEl.type === 'password' ? 'Show' : 'Hide'; };
        keyEl.focus();
      }
      dlg.querySelectorAll<HTMLButtonElement>('[data-brand]').forEach((b) => (b.onclick = () => { provider = b.dataset.brand as ProviderId; model = ''; modelsFor = ''; modelsState = 'idle'; render(); }));
      dlg.querySelectorAll<HTMLButtonElement>('[data-model]').forEach((b) => (b.onclick = () => { model = b.dataset.model!; render(); }));
      const q = $<HTMLInputElement>('wz-q');
      if (q) q.oninput = () => { const pos = q.selectionStart; render(); const n = $<HTMLInputElement>('wz-q')!; n.focus(); n.setSelectionRange(pos, pos); };
      const typed = $<HTMLInputElement>('wz-model');
      if (typed) typed.oninput = () => { model = typed.value.trim(); dlg.querySelectorAll('.model-row.on').forEach((r) => r.classList.remove('on')); const nx = $<HTMLButtonElement>('wz-next'); if (nx) nx.disabled = !canNext(); };
      const sel = $<HTMLSelectElement>('wz-model-sel');
      if (sel) sel.onchange = () => { model = sel.value === MODELS[0].id ? '' : sel.value; };
      const nm = $<HTMLInputElement>('wz-name');
      if (nm) { nm.oninput = () => { name = nm.value; nameTouched = true; $<HTMLButtonElement>('wz-next')!.disabled = !canNext(); }; nm.onkeydown = (e) => { if (e.key === 'Enter' && canNext()) go(5); }; nm.focus(); nm.select(); }
    }

    dlg.addEventListener('close', onClose, { once: true });
    dlg.addEventListener('cancel', () => { /* Esc closes: handled by close event */ });
    render();
    dlg.showModal();
  });
}
