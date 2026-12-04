// node render.js test t1 t2 ...  |  node render.js all <outdir>
const {chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--allow-file-access-from-files']});
const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+__dirname+'/index.html');await p.waitForFunction('window.READY',null,{timeout:120000});
if(process.argv[2]==='test'){for(const t of process.argv.slice(3)){await p.evaluate(t=>__seek(+t),t);await p.screenshot({path:`${process.argv[1].replace('render.js','')}t_${t}.png`});}}
else{const out=process.argv[3];fs.mkdirSync(out,{recursive:true});const n=Math.round(58.9*30);for(let i=0;i<n;i++){await p.evaluate(t=>__seek(t),i/30);await p.screenshot({path:`${out}/${String(i).padStart(4,'0')}.png`});if(i%300==0)console.log(i);}}
await b.close();console.log('ok')})();
