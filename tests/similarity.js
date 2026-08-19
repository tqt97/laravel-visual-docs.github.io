const D=require('./load-docs')();
function norm(s){return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim()}
function shingles(s,n=5){const w=norm(s).split(' ').filter(Boolean),set=new Set();for(let i=0;i<=w.length-n;i++)set.add(w.slice(i,i+n).join(' '));return set}
function jac(a,b){let i=0;for(const x of a)if(b.has(x))i++;return i/(a.size+b.size-i||1)}
const rows=[];
for(const [id,p] of Object.entries(D.pages)){
  for(const x of p.topicDetails||[]) if(String(x.body).length>100) rows.push({id,h:`topic:${x.title}`,b:x.body,s:shingles(x.body)});
  for(const x of p.codeSamples||[]) if(String(x.explanation).length>60) rows.push({id,h:`code:${x.title}`,b:x.explanation,s:shingles(x.explanation)});
}
const exact=[];const seen=new Map();for(const r of rows){const k=norm(r.b);if(seen.has(k))exact.push([seen.get(k),r]);else seen.set(k,r)}
const near=[];for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++){if(rows[i].id===rows[j].id)continue;const s=jac(rows[i].s,rows[j].s);if(s>=0.70)near.push([s,rows[i],rows[j]])}
near.sort((a,b)=>b[0]-a[0]);
if(exact.length||near.length){console.error(`duplicate content failures: exact=${exact.length}, wording>=0.70=${near.length}`);for(const [s,a,b] of near.slice(0,20))console.error(s.toFixed(2),`${a.id}/${a.h}`,'<->',`${b.id}/${b.h}`);process.exit(1)}
console.log(`PASS: ${rows.length} topic/code blocks; 0 exact duplicates; 0 near-duplicate wording pairs >=0.70.`);
