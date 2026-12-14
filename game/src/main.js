import {createWorld,say,sellAll,buy,nextDay} from './world.js';
import {cast,hook,updateFishing} from './fishing.js';
import {render} from './render.js';
import {bindInput} from './input.js';
import {sound} from './audio.js';
import {shotWorld} from './shots.js';
import {SPOTS} from './config.js';
import {rng} from './rng.js';
const canvas=document.querySelector('#game'),ctx=canvas.getContext('2d');
canvas.width=1280;canvas.height=800;
const params=new URLSearchParams(location.search),kind=params.get('shot'),seed=Number(params.get('seed')||1);
let w=kind?shotWorld(kind,seed):createWorld(seed),random=rng(seed),charge=0,charging=false,last=performance.now();
w.random=random;
const aim=()=>{w.mode='aim';w.castTarget={x:760,y:430};charge=.25};
const start=()=>{if(w.mode==='title'){w.mode='playing';say(w,'Morning tide · find a seam, then watch the float.')}else if(w.mode==='end'){nextDay(w);say(w,'The quota rises. The bluecut is waking.')}};
function pointerDown(p){if(kind)return;if(w.shop){if(p.x>750&&p.y>274&&p.y<490){let i=p.y<380?1:2;if(buy(w,i))sound('buy');}return}
if(w.mode==='title'){start();return}
if(w.mode==='end'){start();return}
if(p.x>1130&&p.y>650&&p.y<710){w.shop=!w.shop;return}
if(p.x>1030&&p.y>650&&p.y<710){sellAll(w);return}
if(p.x>1030&&p.y>600&&p.y<650){let i=Math.floor((p.x-1037)/65);if(i>=0&&i<3){w.spot=i;say(w,'Moved to '+SPOTS[i].name+'. Read the new seam.')}return}
if(w.paused)return;
if(w.mode==='playing'&&w.phase==='idle'){w.mode='aim';w.castTarget=p;charge=.25;charging=true}
else if(w.mode==='aim'){w.castTarget=p;cast(w,charge,p);w.mode='playing';charging=false}
else if(w.phase==='bite')hook(w);
else if(w.phase==='reel'){w.reelTap=true}
}
function pointerUp(p){if(kind)return;if(w.mode==='aim'&&charging){w.castTarget=p;cast(w,charge,p);charging=false}}
function keyUp(code){if(code==='Space'&&w.mode==='aim'&&charging){cast(w,charge,w.castTarget);charging=false;w.mode='playing'}}
function keyDown(code){if(kind)return;if(code==='Enter'){start();return}if(code==='KeyR'){w=createWorld(seed);w.random=random;return}if(code==='KeyP'){if(w.mode!=='title'&&w.mode!=='end')w.paused=!w.paused;return}if(code==='KeyB'||code==='Escape'){w.shop=!w.shop;return}if(w.shop){if(code==='Digit1'&&buy(w,1))sound('buy');if(code==='Digit2'&&buy(w,2))sound('buy');return}
if(code==='Digit1'||code==='Digit2'||code==='Digit3'){w.spot=Number(code.slice(-1))-1;say(w,'Water changed to '+SPOTS[w.spot].name);return}
if(code==='Space'){if(w.mode==='title'||w.mode==='end'){start();return}if(w.mode==='aim'){cast(w,charge,w.castTarget);charging=false;w.mode='playing';return}if(w.phase==='bite'){hook(w);return}if(w.phase==='idle'&&w.mode==='playing'){aim();charging=true;return}if(w.phase==='reel')w.reelTap=true}}
const input=bindInput(canvas,w,{pointerDown,pointerUp,keyDown,keyUp});
function frame(now){let dt=Math.min(.04,(now-last)/1000);last=now;if(!kind&&!w.paused){if(charging)charge=Math.min(1,charge+dt*.36);if(w.mode==='playing')updateFishing(w,dt,input.keys,random);if(w.phase==='reel'&&w.reelTap){w.reelProgress+=.035;w.reelTap=false}w.toastTime=Math.max(0,w.toastTime-dt)}render(ctx,w,kind?0:now/1000);requestAnimationFrame(frame)}
requestAnimationFrame(frame);
