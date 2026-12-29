/*
 * Screenshot the whole app at a route, for visual checks.
 *   CDP_PORT=<port> node tools/shot-page.mjs <route, e.g. learn/what-is-a-database/2 or exercises> out.png [width] [height] [dark|light]
 * (Give the route WITHOUT "#/": Git Bash rewrites arguments that contain "/learn/..." into Windows paths.)
 * The browser profile is created in the temp folder and deleted afterwards.
 */
import { spawn, spawnSync } from 'node:child_process';
import { mkdirSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const [routeArg = '', out = 'page.png', W = '1440', H = '900', theme = 'dark'] = process.argv.slice(2);
const port = Number(process.env.CDP_PORT);
if (!port) { console.error('Set CDP_PORT to your own free port.'); process.exit(2); }
const repo = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const url = pathToFileURL(join(repo, 'index.html')).href + '#/' + routeArg.replace(/^.*?#\//, '').replace(/^\//, '');
const EDGE = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe'].find(existsSync);
const prof = join(tmpdir(), `dbms-shot-${port}-${Date.now()}`);
mkdirSync(prof, { recursive: true });
const proc = spawn(EDGE, ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${prof}`, '--no-first-run', 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let ws, n = 0; const pend = {};
const send = (m, p = {}) => new Promise(r => { const i = ++n; pend[i] = r; ws.send(JSON.stringify({ id: i, method: m, params: p })); });
const ev = async e => (await send('Runtime.evaluate', { expression: e, returnByValue: true, awaitPromise: true })).result?.value;
let t;
for (let i = 0; i < 300 && !t; i++) { for (const h of ['127.0.0.1', '[::1]']) { try { t = (await (await fetch(`http://${h}:${port}/json`)).json()).find(x => x.type === 'page'); if (t) break; } catch {} } if (!t) await sleep(250); }
ws = new WebSocket(t.webSocketDebuggerUrl);
await new Promise(r => ws.onopen = r);
ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id && pend[d.id]) { pend[d.id](d.result || {}); delete pend[d.id]; } };
await send('Runtime.enable'); await send('Page.enable');
await send('Emulation.setDeviceMetricsOverride', { width: +W, height: +H, deviceScaleFactor: 1, mobile: +W < 700 });
await send('Page.navigate', { url: pathToFileURL(join(repo, 'index.html')).href });
await sleep(800);
await ev(`localStorage.setItem('dbms-theme', '${theme}'); 1`);
await send('Page.navigate', { url: 'about:blank' });
await sleep(400);
await send('Page.navigate', { url });
await sleep(2500);
await ev(`(async () => { for (let i = 0; i < 80; i++) { if (typeof P === 'undefined' || !P.l || P.stepDone) break; await new Promise(r => setTimeout(r, 100)); } })()`);
// Playground: wait until SQLite (sql.js, loaded from the CDN) is ready and any query has run
await ev(`(async () => { if (!location.hash.startsWith('#/playground')) return; for (let i = 0; i < 150; i++) { if (typeof PG !== 'undefined' && PG.db) break; await new Promise(r => setTimeout(r, 200)); } await new Promise(r => setTimeout(r, 600)); })()`);
await ev(`document.fonts ? document.fonts.ready.then(() => 1) : 1`);
await sleep(900);
const shot = await send('Page.captureScreenshot', { format: 'png' });
writeFileSync(out, Buffer.from(shot.data, 'base64'));
console.log('saved', out);
ws.close();
try { if (process.platform === 'win32') spawnSync('taskkill', ['/PID', String(proc.pid), '/T', '/F'], { stdio: 'ignore' }); else proc.kill('SIGKILL'); } catch {}
let tries = 0;
const clean = () => { try { rmSync(prof, { recursive: true, force: true }); } catch {} if (existsSync(prof) && ++tries < 10) return setTimeout(clean, 500); process.exit(0); };
setTimeout(clean, 800);
