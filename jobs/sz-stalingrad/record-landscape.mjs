// Stalingrad HQ render on Actions: native 30fps, supersample s=1.25, shadow 2048, post on. No interpolation.
import { spawn, execSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
const t0 = Date.now();
const log = m => console.log(`[${((Date.now()-t0)/1000).toFixed(0)}s] ${m}`);
execSync('npm install --ignore-scripts --no-audit --no-fund', { cwd: 'sz', stdio: 'inherit' });
log('deps installed');
execSync('chmod +x chrome-sw.sh');
process.env.CHROME_PATH = process.cwd() + '/chrome-sw.sh';
const N=6, DUR=39.55, chunks=Array.from({length:N},(_,i)=>[i*DUR/N,(i+1)*DUR/N]);
const run = (i,[a,b]) => new Promise((res,rej)=>{
  const p = spawn('node', ['tools/render.mjs','episodes/stalingrad/index.html','--q','s=1.15&sm=2048','--out',`chunk-${i}.mp4`,'--t0',String(a),'--t1',String(b),'--fps','30','--crf','13'],
    { cwd:'sz', env:{...process.env, CHROME_PATH: process.env.CHROME_PATH} });
  p.stdout.on('data',d=>process.stdout.write(`c${i}: ${d}`));
  p.stderr.on('data',d=>process.stderr.write(`c${i}: ${d}`));
  p.on('close',c=>{ log(`chunk ${i} done code=${c}`); c===0?res():rej(new Error('chunk '+i+' code '+c)); });
});
await Promise.all(chunks.map((c,i)=>run(i,c)));
log('all chunks rendered');
writeFileSync('sz/list.txt', chunks.map((_,i)=>`file 'chunk-${i}.mp4'`).join('\n')+'\n');
execSync('ffmpeg -y -loglevel error -f concat -safe 0 -i list.txt -c copy ../video-silent.mp4', { cwd:'sz', stdio:'inherit' });
log('video-silent.mp4 ready');
execSync('ffprobe -v error -show_entries format=duration,size -show_entries stream=width,height,r_frame_rate,nb_frames -of default=noprint_wrappers=1 video-silent.mp4', { stdio:'inherit' });
