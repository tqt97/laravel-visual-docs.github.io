const D=require('./load-docs')();
const errors=[];
const official=Object.entries(D.pages).filter(([,p])=>p.level==='Official Laravel 13');
for(const [id,p] of official){
  if((p.sections||[]).length<8) errors.push(`${id}: needs >=8 deep sections`);
  if((p.visuals||[]).length<3) errors.push(`${id}: needs >=3 visual models`);
  if(!(p.codeSamples||[]).length) errors.push(`${id}: needs code sample`);
  if((p.topicDetails||[]).length!==(p.officialOutline||[]).length) errors.push(`${id}: topic coverage mismatch`);
  for(const x of p.topicDetails||[]){
    if((x.body||'').length<150) errors.push(`${id}/${x.title}: explanation too short`);
    if(!x.source?.startsWith('https://laravel.com/docs/13.x/')) errors.push(`${id}/${x.title}: official deep link missing`);
    if(!(x.checkpoint||'').length) errors.push(`${id}/${x.title}: checkpoint missing`);
  }
  // Catch exact long-sentence reuse inside the same article.
  const seen=new Map();
  const blocks=[...(p.sections||[]).map(x=>x[1]),...(p.topicDetails||[]).map(x=>x.body),...(p.codeSamples||[]).map(x=>x.explanation||'')];
  for(const b of blocks){
    for(const raw of String(b).split(/(?<=[.!?])\s+/)){
      const s=raw.toLowerCase().replace(/\s+/g,' ').trim();
      if(s.split(' ').length<18) continue;
      if(seen.has(s)) errors.push(`${id}: repeated long sentence: ${raw.slice(0,90)}...`); else seen.set(s,true);
    }
  }
}
const all=JSON.stringify(D.pages);
for(const banned of ['subsystem có convention thống nhất','checkpoint riêng của subsystem','không chỉ là tên một facade/helper/api']){
  const count=(all.toLowerCase().match(new RegExp(banned.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'g'))||[]).length;
  if(count>3) errors.push(`boilerplate phrase repeated ${count}x: ${banned}`);
}
if(errors.length){console.error(errors.join('\n'));process.exit(1)}
console.log(`PASS: ${official.length} official pages meet deep-content, per-topic source, 3-visual, code, and within-page repetition gates.`);
