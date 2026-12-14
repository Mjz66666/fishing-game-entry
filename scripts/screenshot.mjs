import { chromium } from "playwright";
import { createServer } from "node:http";
import { createReadStream, statSync } from "node:fs";
import { extname, resolve, join } from "node:path";
import { fileURLToPath } from "node:url";
const root=resolve(fileURLToPath(new URL("../game/",import.meta.url)));
const mime={".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8"};
const server=createServer((req,res)=>{let pathname=decodeURIComponent(new URL(req.url,"http://localhost").pathname);if(pathname==="/")pathname="/index.html";let file=resolve(join(root,pathname));if(!file.startsWith(root)){res.writeHead(403).end();return}try{let n=statSync(file).size;res.writeHead(200,{"content-type":mime[extname(file)]||"application/octet-stream","content-length":n});createReadStream(file).pipe(res)}catch{res.writeHead(404).end()}});
await new Promise(ok=>server.listen(0,"127.0.0.1",ok));
let browser;
try{
 browser=await chromium.launch({headless:true});
 const page=await browser.newPage({viewport:{width:1280,height:800},deviceScaleFactor:1});
 const errors=[];page.on("pageerror",e=>errors.push(e.message));page.on("console",m=>{if(m.type()==="error")errors.push(m.text())});
 for(const [kind,name] of [["cover","1-cover.jpg"],["play","2-play.jpg"],["shop","3-shop.jpg"],["end","4-end.jpg"]]){
  await page.goto("http://127.0.0.1:"+server.address().port+"/?shot="+kind+"&seed=1",{waitUntil:"networkidle"});
  await page.waitForTimeout(250);
  await page.screenshot({path:resolve(root,"../screenshots/"+name),type:"jpeg",quality:82});
 }
 console.log(JSON.stringify({screenshots:4,errors}));
}finally{if(browser)await browser.close();server.close()}
