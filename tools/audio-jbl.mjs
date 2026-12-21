// Graba el sonido real de la demo de auriculares de JBL: suena la calle y, a los `seg` segundos, se prende la cancelación.
// uso: node tools/audio-jbl.mjs <segundos de calle> <segundos con cancelación>
import { writeFileSync } from 'node:fs';
import { abrir, sleep } from './cdp.mjs';
const [calle, anc] = [+process.argv[2] || 3.6, +process.argv[3] || 3.6];
const b = await abrir();
try {
  const p = await b.pagina(1360, 850);
  await p.send('Page.addScriptToEvaluateOnNewDocument', { source: `(()=>{const c=AudioNode.prototype.connect;AudioNode.prototype.connect=function(d,...a){const r=c.call(this,d,...a);if(d instanceof AudioDestinationNode){const m=d.context.createMediaStreamDestination();c.call(this,m);const rec=new MediaRecorder(m.stream,{mimeType:'audio/webm;codecs=opus',audioBitsPerSecond:160000});const t=[];rec.ondataavailable=e=>t.push(e.data);window.__fin=()=>new Promise(o=>{rec.onstop=async()=>{const u=new Uint8Array(await new Blob(t).arrayBuffer());let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));o(btoa(s))};rec.stop()});rec.start()}return r}})()` });
  await p.ir('https://jbl-uruguay-web.vercel.app/', 3000);
  await p.ev(`document.querySelector('[data-anc-sound]').click()`);
  await sleep(calle * 1000);
  await p.ev(`document.querySelector('[data-anc-switch]').click()`);
  await sleep(anc * 1000);
  writeFileSync('tools/_jbl.webm', Buffer.from(await p.ev('__fin()'), 'base64'));
} catch (e) { console.log(e.message); } finally { await b.cerrar(); }
process.exit(0);
