// Render on YOUR computer (Windows / Mac / Linux): pick a video -> checks (gates) -> Preview or Full HD -> out/.
// Never overwrites: a new file gets _b, _c ...
//   node render.mjs                 interactive
//   node render.mjs --gates         checks only
//   node render.mjs --studio        live editor (Remotion Studio)
//   VIDEO=05_my_story SIZE=preview node render.mjs   no questions (SIZE = preview | full)
import {spawnSync} from 'node:child_process';
import {existsSync, readdirSync, readFileSync, mkdirSync} from 'node:fs';
import {createInterface} from 'node:readline/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

process.chdir(path.dirname(fileURLToPath(import.meta.url)));
const win = process.platform === 'win32';
const run = (cmd, args, env = {}) => spawnSync(cmd, args, {stdio: 'inherit', shell: win, env: {...process.env, ...env}}).status === 0;
const rl = createInterface({input: process.stdin, output: process.stdout});
const ask = async (q) => (await rl.question(q)).trim();
const arg = process.argv.slice(2);

if (!existsSync('node_modules/remotion')) {
  console.log('First run: installing (a few minutes)...');
  if (!run('npm', ['install'])) { console.log('npm install failed.'); process.exit(1); }
}
const vids = readdirSync('src/videos', {withFileTypes: true}).filter((d) => d.isDirectory() && /^\d/.test(d.name)).map((d) => d.name).sort();
let VIDEO = process.env.VIDEO;
if (!VIDEO) {
  console.log('Videos:');
  vids.forEach((v, i) => { let ver = ''; try { ver = readFileSync(`src/videos/${v}/VERSION`, 'utf8').trim(); } catch {} console.log(`  ${i + 1}) ${v}  (${ver})`); });
  VIDEO = vids.length === 1 ? vids[0] : vids[Number(await ask('Which video? ')) - 1];
}
if (!VIDEO || !vids.includes(VIDEO)) { console.log('No such video in src/videos.'); process.exit(1); }
const env = {VIDEO};

if (arg.includes('--studio')) { run('npx', ['remotion', 'studio', 'src/index.ts'], env); process.exit(0); }

console.log('== checks ==');
const ok = run('npx', ['tsx', '--tsconfig', `src/videos/${VIDEO}/tsconfig.json`, 'src/engine/check/gates.ts'], env);
if (!ok) { console.log('CHECKS FAILED - send this window to the AI.'); process.exit(1); }
if (arg.includes('--gates')) process.exit(0);

let size = process.env.SIZE;
if (!size) size = (await ask('SIZE:  1) Preview (540x960, fast)   2) Full HD (1080x1920)  -> ')) === '2' ? 'full' : 'preview';
rl.close();
const COMP = size === 'full' ? 'Video' : 'Preview';
let V = 'v1'; try { V = readFileSync(`src/videos/${VIDEO}/VERSION`, 'utf8').trim() || 'v1'; } catch {}
mkdirSync('out', {recursive: true});
let F = `out/${VIDEO}_${V}_${size}.mp4`;
for (const x of 'bcdefghijk') { if (!existsSync(F)) break; F = `out/${VIDEO}_${V}_${size}_${x}.mp4`; }
console.log(`== rendering ${F} ==`);
if (run('npx', ['remotion', 'render', 'src/index.ts', COMP, F, '--codec', 'h264', '--crf', '18', '--timeout=240000', '--concurrency=2'], env)) console.log(`Saved: ${F}`);
