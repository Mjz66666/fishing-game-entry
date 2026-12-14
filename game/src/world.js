import {GEAR} from './config.js';
export function createWorld(seed){return{seed:seed||1,mode:'title',day:1,clock:6.15,money:38,catches:[],sold:0,spot:0,gear:0,owned:[0],castPower:.55,castTarget:{x:790,y:440},bobber:{x:790,y:440},phase:'idle',phaseTime:0,wait:0,hookWindow:0,hooked:false,tension:.2,fish:null,fishX:0,fishY:0,reelProgress:0,fight:0,particles:[],toast:'',toastTime:0,paused:false,goal:75,best:null,dayValue:0,log:['The tide is turning. Pick a seam and watch the float.'],shop:false}}
export const gear=w=>GEAR[w.gear];
export function say(w,text){w.log.unshift(text);w.log.length=Math.min(5,w.log.length);w.toast=text;w.toastTime=2.5}
export function sellAll(w){let total=w.catches.reduce((n,c)=>n+c.value,0);w.money+=total;w.sold+=total;if(total)say(w,'Creel sold · '+total+' crowns');w.catches=[];return total}
export function buy(w,i){let cost=[0,55,105][i];if(i<1||i>2||w.owned.includes(i)||w.money<cost)return false;w.money-=cost;w.owned.push(i);w.gear=i;say(w,GEAR[i].rod+' fitted · longer cast');return true}
export function nextDay(w){sellAll(w);w.day++;w.clock=6.1;w.goal=Math.round(w.goal*1.22+18);w.dayValue=0;w.mode='playing';w.phase='idle';w.log.unshift('Day '+w.day+' · richer water, sharper fish.')}
