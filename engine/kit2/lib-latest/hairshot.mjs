// node tools/hairshot.mjs (PORT, serving web/ with hairsheet.html) -> stills/hair_front.png, stills/hair_side.png
import fs from 'fs'; fs.mkdirSync('stills', { recursive: true });
import { chromium } from 'playwright';
const b=await chromium.launch(); const pg=await b.newPage({viewport:{width:1200,height:700}});
pg.on('pageerror',e=>console.log('ERR',e.message)); pg.on('console',m=>{if(m.type()==='error')console.log('CON',m.text())});
for (const v of ['front','side']) { await pg.goto(`http://localhost:${process.env.PORT||8765}/hairsheet.html?view=${v}`); await pg.waitForFunction('window.done',null,{timeout:20000}).catch(()=>{}); await pg.waitForTimeout(500); await pg.screenshot({path:`stills/hair_${v}.png`,fullPage:true}); }
await b.close();
