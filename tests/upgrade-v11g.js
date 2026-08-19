const fs=require('fs'),vm=require('vm'),path=require('path');const c={window:{}};c.window.window=c.window;vm.createContext(c);for(const f of fs.readdirSync('content/pages').filter(x=>x.endsWith('.js')).sort())vm.runInContext(fs.readFileSync('content/pages/'+f,'utf8'),c);const pages=c.window.LVD_PAGES;const cl=s=>String(s||'').replace(/\s+/g,' ').trim();const s1=s=>cl(s).split(/(?<=[.!?])\s+/)[0]||cl(s);
for(const [slug,p] of Object.entries(pages)){
 const a=p.advancedStudy||{},d=p.deepDive||{},m=p.mastery||{};
 if(p.level!=='Official Laravel 13'){
   m.usage=`Chọn ${p.title} khi boundary này cần rõ ràng: ${s1(a.ownership||d.boundary||p.summary)} Dấu hiệu pressure: ${s1(a.misconception||d.misconception||m.pitfalls||p.summary)}`;
 }
 const hs=(p.officialOutline||p.topicDetails?.map(x=>x.title)||[]).filter(Boolean);const h0=hs[0]||p.title,hm=hs[Math.floor(hs.length/2)]||h0,hl=hs[hs.length-1]||hm;const pool=[a.mechanismChain,a.runtimeTrace,a.ownership,a.apiBoundary,a.diagnosticPlaybook,a.failureContract,a.misconception,d.mechanism,d.boundary,d.diagnostic,d.misconception,m.usage,m.pitfalls,p.summary].filter(Boolean);
 p.interviewQA=(p.interviewQA||[]).map((q,i)=>({...q,
   question:i===4?`${p.kind} · ${p.title}: API surface che mechanism nào?`:i===7?`${p.kind} · ${p.title}: nếu tự thay framework primitive, responsibility nào xuất hiện?`:q.question,
   expectedAnswer:`${p.kind} · ${p.title}: ${s1(pool[(i*2+1)%pool.length])} ${s1(pool[(i*2+7)%pool.length])}`
 }));
 p.caseStudies=(p.caseStudies||[]).map((cs,idx)=>({...cs,interview:`${p.kind} · ${p.title}: ${idx===0?'nối symptom với diagnostic evidence và owner':'so constraints với boundary, cost, test seam'}.`}));
 const c0=p.caseStudies?.[0];p.sections=(p.sections||[]).map(([h,b])=>h.startsWith('Misconception & trade-off')?[h,`${cl(a.misconception||d.misconception||'')} ${cl(m.pitfalls||'')}`]:h.startsWith('Case lens')?[h,`${cl(c0?.rootCause||'')} ${cl(c0?.decision||'')}`]:[h,b]);
 const fp=path.join('content/pages',`${slug}.js`);fs.writeFileSync(fp,`window.LVD_PAGES=window.LVD_PAGES||{};\nwindow.LVD_PAGES[${JSON.stringify(slug)}]=${JSON.stringify(p,null,2)};\n`);
}
console.log('v11g rewritten');
