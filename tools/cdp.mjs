// Abre un Chrome propio sin ventana y devuelve páginas controlables. Lo cierra y borra su perfil al terminar.
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
export const sleep = ms => new Promise(r => setTimeout(r, ms));
export async function abrir() {
  const perfil = mkdtempSync(join(tmpdir(), 'nw-chrome-'));
  const puerto = 9400 + Math.floor(Math.random() * 500);
  const proc = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${puerto}`, `--user-data-dir=${perfil}`, '--hide-scrollbars', '--no-first-run', '--mute-audio', '--autoplay-policy=no-user-gesture-required', '--disable-extensions', 'about:blank'], { stdio: 'ignore' });
  for (let i = 0; i < 80; i++) { await sleep(250); try { await (await fetch(`http://127.0.0.1:${puerto}/json/version`)).json(); break; } catch {} }
  const pagina = async (width, height, { movil = width < 768, escala = 1 } = {}) => {
    const t = await (await fetch(`http://127.0.0.1:${puerto}/json/new?about:blank`, { method: 'PUT' })).json();
    const ws = new WebSocket(t.webSocketDebuggerUrl);
    await new Promise(r => ws.addEventListener('open', r, { once: true }));
    let id = 0; const pend = new Map(), errores = [];
    ws.addEventListener('message', e => {
      const m = JSON.parse(e.data);
      if (m.id && pend.has(m.id)) { pend.get(m.id)(m); pend.delete(m.id); }
      if (m.method === 'Runtime.exceptionThrown') errores.push(m.params.exceptionDetails.exception?.description?.slice(0, 200) || m.params.exceptionDetails.text);
      if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') errores.push((m.params.entry.text + ' ' + (m.params.entry.url || '')).slice(0, 200));
    });
    const send = (method, params = {}) => new Promise((r, j) => { const i = ++id; const to = setTimeout(() => { pend.delete(i); j(new Error('sin respuesta: ' + method)); }, 45000); pend.set(i, m => { clearTimeout(to); r(m.result ?? m); }); ws.send(JSON.stringify({ id: i, method, params })); });
    const ev = async e => { const r = await send('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result?.value; };
    await send('Runtime.enable'); await send('Log.enable'); await send('Page.enable');
    await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: escala, mobile: movil });
    if (movil) { await send('Emulation.setTouchEmulationEnabled', { enabled: true }); await send('Emulation.setUserAgentOverride', { userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Mobile Safari/537.36' }); }
    const foto = async (o = {}) => Buffer.from((await send('Page.captureScreenshot', { format: 'png', ...o })).data, 'base64');
    const clic = async (x, y) => { for (const type of ['mouseMoved', 'mousePressed', 'mouseReleased']) await send('Input.dispatchMouseEvent', { type, x, y, button: type === 'mouseMoved' ? 'none' : 'left', clickCount: 1 }); };
    return { send, ev, foto, clic, errores, width, height, ir: async (url, ms = 1500) => { await send('Page.navigate', { url }); for (let i = 0; i < 60; i++) { await sleep(250); try { if (await ev('document.readyState') === 'complete') break; } catch {} } await sleep(ms); } };
  };
  const cerrar = async () => { proc.kill(); await sleep(700); try { rmSync(perfil, { recursive: true, force: true }); } catch {} };
  return { pagina, cerrar };
}
