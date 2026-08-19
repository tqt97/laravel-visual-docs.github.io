const fs=require('fs'),vm=require('vm'),path=require('path');const c={window:{}};c.window.window=c.window;vm.createContext(c);for(const f of fs.readdirSync('content/pages').filter(x=>x.endsWith('.js')).sort())vm.runInContext(fs.readFileSync('content/pages/'+f,'utf8'),c);const pages=c.window.LVD_PAGES;const cl=s=>String(s||'').replace(/\s+/g,' ').trim();const s1=s=>cl(s).split(/(?<=[.!?])\s+/)[0]||cl(s);
for(const [slug,p] of Object.entries(pages)){
 if(p.level!=='Official Laravel 13'){
  const a=p.advancedStudy||{},d=p.deepDive||{},m=p.mastery||{};d.diagnostic=`${p.title}: ${s1(d.misconception||a.misconception||m.pitfalls||p.summary)} Evidence boundary: ${s1(d.boundary||a.ownership||p.summary)}`;a.diagnosticPlaybook=d.diagnostic;
  p.caseStudies=(p.caseStudies||[]).map((cs,idx)=>({...cs,scenario:idx===0?`${p.title}: failure scenario — ${s1(a.failureContract||d.misconception||m.pitfalls||p.summary)} Quan sát boundary: ${s1(a.ownership||d.boundary||p.summary)}`:`${p.title}: design scenario — ${s1(a.apiBoundary||m.usage||p.summary)} Review constraint: ${s1(a.misconception||d.misconception||p.summary)}`}));
  const pool=[a.mechanismChain,a.runtimeTrace,a.ownership,a.apiBoundary,a.diagnosticPlaybook,a.failureContract,a.misconception,d.mechanism,d.boundary,d.diagnostic,d.misconception,m.usage,m.pitfalls,p.summary].filter(Boolean);
  p.interviewQA=(p.interviewQA||[]).map((q,i)=>({...q,expectedAnswer:`${p.title}: ${s1(pool[(i*2+1)%pool.length])} ${s1(pool[(i*2+7)%pool.length])}`,seniorSignal:`${p.title}: ${s1(pool[(i*2+4)%pool.length])}`}));
 }
 const fp=path.join('content/pages',`${slug}.js`);fs.writeFileSync(fp,`window.LVD_PAGES=window.LVD_PAGES||{};\nwindow.LVD_PAGES[${JSON.stringify(slug)}]=${JSON.stringify(p,null,2)};\n`);
}
console.log('v11f rewritten');
