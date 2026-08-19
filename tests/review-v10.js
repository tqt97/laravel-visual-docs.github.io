const fs=require('fs'),vm=require('vm');
const ctx={window:{}};ctx.window.window=ctx.window;vm.createContext(ctx);
for(const f of fs.readdirSync('content/pages').filter(x=>x.endsWith('.js')).sort())vm.runInContext(fs.readFileSync('content/pages/'+f,'utf8'),ctx);
const pages=ctx.window.LVD_PAGES; const entries=Object.entries(pages);
const stop=new Set('và là của trong cho một các có được với để khi từ theo hoặc không bài này framework application runtime api production mechanism boundary state owner failure evidence trade off laravel nên cần hãy đang sẽ vào ra về giữa tại như'.split(' '));
const tok=s=>new Set(String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9\s]/g,' ').split(/\s+/).filter(x=>x.length>3&&!stop.has(x)));
const jac=(a,b)=>{a=tok(a);b=tok(b);let i=0;for(const x of a)if(b.has(x))i++;const u=a.size+b.size-i;return u?i/u:0};
let errors=[];let max={score:0};
for(const [slug,p] of entries){
 if(!p.advancedStudy)errors.push(`${slug}: missing advancedStudy`);
 const a=p.advancedStudy||{};
 for(const k of ['mechanismChain','runtimeTrace','ownership','apiBoundary','diagnosticPlaybook','failureContract','misconception']) if(!a[k]||a[k].length<45)errors.push(`${slug}: weak advanced ${k}`);
 if(!Array.isArray(a.productionQA)||a.productionQA.length<4)errors.push(`${slug}: productionQA <4`);
 for(const [i,q] of (a.productionQA||[]).entries()) if(!q.question||!q.answer||q.answer.length<90)errors.push(`${slug}: productionQA ${i+1} missing/weak answer`);
 for(const group of ['recall','explain','apply']){
   const xs=p.revisionQA?.[group]; if(!Array.isArray(xs)||!xs.length)errors.push(`${slug}: missing revisionQA.${group}`);
   for(const [i,q] of (xs||[]).entries())if(!q.question||!q.answer||q.answer.length<65)errors.push(`${slug}: weak ${group} answer ${i+1}`);
 }
 if(!Array.isArray(p.checkpointQA)||p.checkpointQA.length<3)errors.push(`${slug}: missing checkpointQA`);
 for(const [i,q] of (p.checkpointQA||[]).entries())if(!q.answer||q.answer.length<65)errors.push(`${slug}: weak checkpoint answer ${i+1}`);
 for(const [i,q] of (p.interviewQA||[]).entries())if(!q.expectedAnswer||q.expectedAnswer.length<100)errors.push(`${slug}: interview answer ${i+1} weak`);
 const text=JSON.stringify(p.advancedStudy).toLowerCase();
 const bad={
  'ai-sdk':['migration rollback','blade directive'],
  'migrations':['prompt injection','tool calling'],
  'service-container':['eager loading','csrf token'],
  'routing':['dirty tracking','embedding vector'],
  'eloquent-relationships':['service provider boot','csrf token rotation'],
  'testing-getting-started':['replica lag','signed url generation']
 }[slug]||[];
 for(const b of bad)if(text.includes(b))errors.push(`${slug}: cross-domain phrase ${b}`);
}
const fields=['mechanismChain','runtimeTrace','ownership','apiBoundary','diagnosticPlaybook','failureContract','misconception'];
// Strict anti-boilerplate gate: no identical 12-word sequence is allowed in the same Advanced field across two pages.
const gramOwners=new Map();
const words=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim().split(/\s+/).filter(Boolean);
for(const [slug,p] of entries){
  for(const f of fields){
    const w=words(p.advancedStudy?.[f]);
    for(let i=0;i<=w.length-12;i++){
      const g=`${f}|${w.slice(i,i+12).join(' ')}`;
      if(!gramOwners.has(g))gramOwners.set(g,new Set());
      gramOwners.get(g).add(slug);
    }
  }
}
for(const [g,owners] of gramOwners)if(owners.size>1)errors.push(`shared 12-word Advanced phrase: ${[...owners].join(' <> ')} :: ${g}`);
// Whole-knowledge signature permits conceptual neighbors, but rejects template-like page profiles.
for(let i=0;i<entries.length;i++)for(let j=i+1;j<entries.length;j++){
 const [sa,a]=entries[i],[sb,b]=entries[j];
 const sig=x=>[x.mechanismChain,x.ownership,x.diagnosticPlaybook,x.failureContract,x.misconception].join(' ');
 const score=jac(sig(a.advancedStudy||{}),sig(b.advancedStudy||{}));
 if(score>max.score)max={score,sa,sb,f:'knowledgeSignature'};
 if(score>=0.26)errors.push(`knowledge signature ${score.toFixed(3)}: ${sa} <> ${sb}`);
}
// Every heading checkpoint rendered as an exercise must also have an answer key.
for(const [slug,p] of entries)for(const [i,t] of (p.topicDetails||[]).entries())if(t.checkpoint&&(!t.checkpointAnswer||t.checkpointAnswer.length<100))errors.push(`${slug}: topic checkpoint ${i+1} missing answer`);
const renderer=fs.readFileSync('assets/js/render.js','utf8');
if(!renderer.includes('qaDetails'))errors.push('renderer missing qaDetails');
if(!renderer.includes('checkpointBlock(p)'))errors.push('renderer missing checkpoint answer block');
if(/<details[^>]+open/.test(renderer))errors.push('answer details must default closed');
const css=fs.readFileSync('assets/css/article.css','utf8');
if(!css.includes('.study-qa-answer'))errors.push('answer CSS missing');
console.log(`v10 pages=${entries.length}; max advanced similarity=${max.score.toFixed(3)} ${max.f||''} ${max.sa||''} <> ${max.sb||''}`);
if(errors.length){console.error(errors.slice(0,80).join('\n'));console.error(`FAIL ${errors.length} issue(s)`);process.exit(1);}console.log('PASS review-v10');
