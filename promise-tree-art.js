(()=>{
'use strict';
// Leaf-bearing canopy regions in the supplied 1674 × 940 illustration, as percentages.
const patches=[[23,10,16,6],[16,18,15,7],[39,16,10,6],[5,29,13,7],[29,27,17,7],[48,29,12,7],[9,40,13,7],[41,39,14,7],[55,43,8,6],[32,51,12,5],[7,48,8,5]];
function onLeaves(x,y){return patches.some(([cx,cy,rx,ry])=>((x-cx)/rx)**2+((y-cy)/ry)**2<=1)}
// A fixed, spread-out set of anchors avoids moving old flowers when a new one arrives.
const candidates=[];for(let y=5;y<56;y+=2)for(let x=2;x<62;x+=2)if(onLeaves(x,y))candidates.push({x,y});
const slots=[{x:29,y:14}];while(slots.length<48){let best=null,distance=-1;for(const p of candidates){const d=Math.min(...slots.map(s=>(p.x-s.x)**2+((p.y-s.y)*940/1674)**2));if(d>distance){distance=d;best=p}}slots.push({...best});candidates.splice(candidates.indexOf(best),1)}
function hash(s){let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function identity(row){return row.id||row.created_at+row.payload.name+row.payload.message}
function anchors(rows){const occupied=new Set();return rows.map(row=>{const key=identity(row),h=hash(key);let slot=h%slots.length;while(occupied.has(slot))slot=(slot+1)%slots.length;occupied.add(slot);return{...slots[slot],key,variant:h%6,angle:((h>>>5)%45)-22,scale:.84+((h>>>10)%25)/100}})}
window.PromiseTreeArt={slots,onLeaves,anchors};
})();
