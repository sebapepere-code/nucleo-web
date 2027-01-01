// Graba el recorrido de una web en compu y en celular con el mismo guion y el mismo tiempo.
// El reloj de la página se controla desde acá: cada cuadro avanza 1/FPS exacto, así el video sale fluido aunque la compu esté ocupada.
// uso: node tools/grabar.mjs <slug> [compu|celu] [--prueba]
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { abrir, sleep } from './cdp.mjs';
import { GUIONES } from './guiones.mjs';

const [slug, solo, prueba] = [process.argv[2], ['compu', 'celu'].find(v => process.argv.includes(v)), process.argv.includes('--prueba')];
const FPS = prueba ? +(process.env.FPS || 2) : 25;
const guion = GUIONES[slug];
const SALIDA = 'public/recorridos';
mkdirSync(SALIDA, { recursive: true });

// Reloj propio: se instala antes que cualquier script de la web.
const RELOJ = `(()=>{if(window.__r)return;const RD=Date,rp=performance.now.bind(performance),raf=window.requestAnimationFrame.bind(window),st=window.setTimeout.bind(window);
const R=window.__r={fijo:false,t:0,base:0,cola:new Map(),id:1,tm:new Map(),st};
const ahora=()=>R.fijo?R.t:rp();R.ahora=ahora;const d0=RD.now()-rp();
performance.now=()=>ahora();
window.Date=class extends RD{constructor(...a){a.length?super(...a):super(d0+ahora())}static now(){return d0+ahora()}};
window.requestAnimationFrame=f=>{const i=R.id++;R.cola.set(i,f);if(!R.fijo)raf(()=>{if(!R.fijo&&R.cola.delete(i))f(ahora())});return i};
window.cancelAnimationFrame=i=>R.cola.delete(i);
window.setTimeout=(f,ms=0,...a)=>{const i=1e6+R.id++;R.tm.set(i,{f:typeof f==='function'?()=>f(...a):()=>(0,eval)(f),en:ahora()+(+ms||0)});if(!R.fijo)st(()=>{if(!R.fijo){const x=R.tm.get(i);if(x){R.tm.delete(i);x.f()}}},ms);return i};
window.clearTimeout=i=>{R.tm.delete(i)};
window.setInterval=(f,ms=0,...a)=>{const i=1e6+R.id++;const p=Math.max(16,+ms||0);const x={f:()=>f(...a),en:ahora()+p,cada:p};R.tm.set(i,x);const v=()=>{if(R.fijo||!R.tm.has(i))return;x.en=ahora()+p;x.f();st(v,p)};st(v,p);return i};
window.clearInterval=i=>{R.tm.delete(i)};
R.fijar=()=>{R.t=rp();R.fijo=true};
R.paso=async dt=>{R.t+=dt;for(const [i,x] of [...R.tm])if(x.en<=R.t&&R.tm.has(i)){if(x.cada)x.en=R.t+x.cada;else R.tm.delete(i);try{x.f()}catch(e){}}
 const c=[...R.cola];R.cola.clear();for(const [,f] of c)try{f(R.t)}catch(e){}
 for(const a of document.getAnimations()){if(!a.__nw){a.__nw=1;try{a.pause()}catch(e){}}
  try{const fin=a.effect?.getComputedTiming().endTime??Infinity;const s=(a.currentTime??0)+dt;if(s>=fin)a.finish();else a.currentTime=s}catch(e){}}
 for(const v of document.querySelectorAll('video')){if(!v.paused||v.__nw){v.__nw=1;v.pause();const n=v.currentTime+dt/1000;if(v.duration&&v.seekable.length)v.currentTime=v.loop?n%v.duration:Math.min(n,v.duration)}}
 await new Promise(r=>raf(()=>r()));};
})()`;

const EAGER = `document.querySelectorAll('img[loading=lazy]').forEach(i=>i.loading='eager')`;
// Con `calentar: true` en el guion, recorre la página antes de grabar para que mapas e imágenes ya estén cargados.
const calentar = async p => { if (!guion.calentar) return; const h = await p.ev('document.documentElement.scrollHeight'); for (let y = 0; y < h; y += 500) { await p.ev(`scrollTo({top:${y},behavior:'instant'})`); await sleep(350); } await p.ev(`scrollTo({top:0,behavior:'instant'})`); await sleep(1500); };
const suave = k => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);

async function grabar(b, tipo) {
  const compu = tipo === 'compu';
  const p = await b.pagina(compu ? 1360 : 390, compu ? 850 : 844, { movil: !compu, escala: compu ? 1 : 1.25 });
  await p.send('Page.addScriptToEvaluateOnNewDocument', { source: RELOJ });
  await p.ir(guion.url, guion.espera ?? 6000);
  await p.ev(EAGER); await sleep(2500); await calentar(p);
  await p.ev(`document.documentElement.style.scrollBehavior='auto';__r.fijar();document.getAnimations().forEach(a=>{const e=a.effect?.getComputedTiming().endTime;if(e!==undefined&&e!==Infinity&&a.currentTime>=e){}});scrollTo(0,0)`);
  const archivo = `${SALIDA}/${slug}-${tipo}`;
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-r', `${FPS}`, '-i', '-', '-vf', compu ? 'scale=1200:-2' : 'scale=390:-2', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', compu ? '25' : '24', '-pix_fmt', 'yuv420p', '-g', '50', '-movflags', '+faststart', prueba ? `${archivo}-prueba.mp4` : `${archivo}.mp4`], { stdio: ['pipe', 'inherit', 'inherit'] });
  const fin = new Promise(r => ff.on('close', r));
  let n = 0;
  const cuadro = async () => {
    await p.ev(`__r.paso(${1000 / FPS})`);
    const { data } = await p.send('Page.captureScreenshot', { format: 'jpeg', quality: 88, optimizeForSpeed: true });
    if (!ff.stdin.write(Buffer.from(data, 'base64'))) await new Promise(r => ff.stdin.once('drain', r));
    n++;
  };
  const cuadros = async (seg, porCuadro) => { const c = Math.max(1, Math.round(seg * FPS)); for (let i = 1; i <= c; i++) { if (porCuadro) await porCuadro(i / c); await cuadro(); } };
  const donde = async (sel, dy = 0) => p.ev(`(()=>{const q=${JSON.stringify(sel)};if(typeof q==='number')return Math.min(q,document.documentElement.scrollHeight-innerHeight);const [s,t]=Array.isArray(q)?q:[q];const e=[...document.querySelectorAll(s)].find(e=>e.offsetWidth>0&&(!t||(e.innerText+' '+(e.ariaLabel||'')+' '+e.title).toLowerCase().includes(t.toLowerCase())));if(!e)return null;const f=innerWidth<768?70:80;return Math.max(0,Math.min(document.documentElement.scrollHeight-innerHeight,e.getBoundingClientRect().top+scrollY-f+${dy}))})()`);
  for (const p0 of guion.pasos) {
    const paso = { ...p0, ...p0[tipo] };
    const v = x => (x && typeof x === 'object' && !Array.isArray(x) && ('compu' in x || 'celu' in x) ? x[tipo] : x);
    const seg = paso.seg ?? 1;
    if (paso.marca) console.log(`${tipo}: ${paso.marca} en ${(n / FPS).toFixed(2)} s`);
    if (paso.ir !== undefined) {
      const y1 = await donde(v(paso.ir), v(paso.dy) ?? 0);
      if (y1 === null) { console.log(`${tipo}: no encontré ${JSON.stringify(v(paso.ir))}`); await cuadros(seg); continue; }
      const y0 = await p.ev('scrollY');
      await cuadros(seg, k => p.ev(`window.scrollTo(0,${y0 + (y1 - y0) * suave(k)})`));
    } else if (paso.clic !== undefined) {
      const ok = await p.ev(`(()=>{const q=${JSON.stringify(v(paso.clic))};const [s,t]=Array.isArray(q)?q:[q];const e=[...document.querySelectorAll(s)].find(e=>e.offsetWidth>0&&(!t||(e.innerText+' '+(e.ariaLabel||'')+' '+e.title).toLowerCase().includes(t.toLowerCase())));if(!e)return false;e.click();return true})()`);
      if (!ok) console.log(`${tipo}: no pude tocar ${JSON.stringify(v(paso.clic))}`);
      await cuadros(seg);
    } else if (paso.abrir) {
      // Cambia de página fuera de cámara: el corte dura lo mismo en los dos videos.
      await p.ir(paso.abrir, paso.espera ?? 4000);
      await p.ev(EAGER); await sleep(2000); await calentar(p);
      await p.ev(`document.documentElement.style.scrollBehavior='auto';__r.fijar();scrollTo(0,0)`);
      await cuadros(seg);
    } else if (paso.js) { await p.ev(v(paso.js)); await cuadros(seg); }
    else await cuadros(seg);
  }
  ff.stdin.end();
  await fin;
  if (!prueba) spawn('ffmpeg', ['-v', 'error', '-y', '-ss', '1', '-i', `${archivo}.mp4`, '-frames:v', '1', '-c:v', 'libwebp', '-quality', '80', `${archivo}.webp`], { stdio: 'inherit' });
  else { spawn('ffmpeg', ['-v', 'error', '-y', '-i', `${archivo}-prueba.mp4`, '-vf', `select=not(mod(n\\,${Math.max(1, Math.round(n / 24))})),scale=${compu ? 300 : 130}:-2,tile=${compu ? '6x4' : '12x2'}`, '-frames:v', '1', `tools/_${slug}-${tipo}.jpg`], { stdio: 'inherit' }); await sleep(1500); }
  console.log(`${slug} ${tipo}: ${n} cuadros, ${(n / FPS).toFixed(1)} s`, p.errores.slice(0, 2).join(' | '));
}

const b = await abrir();
try { for (const t of solo ? [solo] : ['compu', 'celu']) await grabar(b, t); }
catch (e) { console.log('ERROR', e.message); process.exitCode = 1; }
finally { await b.cerrar(); }
await sleep(1500);
process.exit();
