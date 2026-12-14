export function rng(seed){let s=(Number(seed)||1)>>>0;return()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^s>>>15,1|s);t^=t+Math.imul(t^t>>>7,61|t);return((t^t>>>14)>>>0)/4294967296}}
export function choose(r,a){return a[Math.floor(r()*a.length)]}
