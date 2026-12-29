import {spawn,execSync} from 'node:child_process';import fs from 'node:fs';
execSync('mkdir -p studio frames && tar -xzf studio.tar.gz -C studio',{stdio:'inherit'});
const total=68.077,chunks=2,per=Math.ceil(total*30/chunks);
const jobs=[];
for(let c=0;c<chunks;c++){
 const from=(c*per/30).toFixed(4),to=Math.min(total,(c+1)*per/30).toFixed(4);
 if(+from>=total)break;
 const out=`frames/c${c}`;fs.mkdirSync(out,{recursive:true});
 jobs.push(new Promise((res,rej)=>{
  const p=spawn('node',['server/frameexport_run.mjs','pin-boy-trench','--quality','good','--outdir',`../${out}`,'--from',from,'--to',to,'--fmt','jpeg','--q','0.95','--batch','1'],{cwd:'studio',env:{...process.env,STUDIO_NO_TCP:'1',CHROME_PATH:process.env.CHROME_PATH||'/usr/bin/google-chrome'}});
  p.stdout.on('data',d=>process.stdout.write(`[c${c}] ${d}`));p.stderr.on('data',d=>process.stderr.write(`[c${c}] ${d}`));
  p.on('close',code=>code===0?res():rej(new Error(`chunk ${c} exit ${code}`)));
 }));
}
await Promise.all(jobs);
let idx=0;fs.mkdirSync('frames/all',{recursive:true});
for(let c=0;c<chunks;c++){const dir=`frames/c${c}`;if(!fs.existsSync(dir))continue;
 for(const f of fs.readdirSync(dir).sort()){fs.renameSync(`${dir}/${f}`,`frames/all/frame_${String(idx++).padStart(5,'0')}.jpg`);}}
console.log('merged frames',idx);
execSync('ffmpeg -y -v error -framerate 30 -i frames/all/frame_%05d.jpg -c:v libx264 -crf 16 -preset medium -pix_fmt yuv420p -r 30 video-silent.mp4',{stdio:'inherit'});
console.log('video-silent.mp4',fs.statSync('video-silent.mp4').size);
