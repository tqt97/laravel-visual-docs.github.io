const D=require('./load-docs')();
function toks(s){return new Set(s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').split(/\s+/).filter(x=>x.length>3))}
function jac(a,b){let i=0;for(const x of a)if(b.has(x))i++;return i/(a.size+b.size-i||1)}
const paras=[];for(const [id,p] of Object.entries(D.pages))for(const [h,b] of p.sections)paras.push({id,h,b,t:toks(b)});let pairs=[];
for(let i=0;i<paras.length;i++)for(let j=i+1;j<paras.length;j++){if(paras[i].id===paras[j].id)continue;const s=jac(paras[i].t,paras[j].t);if(s>=0.48)pairs.push([s,paras[i],paras[j]])}
pairs.sort((a,b)=>b[0]-a[0]);console.log(`Near-duplicate threshold >=0.48: ${pairs.length}`);for(const [s,a,b] of pairs.slice(0,20))console.log(s.toFixed(2),`${a.id}/${a.h}`,'<->',`${b.id}/${b.h}`);if(pairs.some(x=>x[0]>=0.90))process.exit(1);
