const fs=require('fs'),vm=require('vm'),path=require('path');const c={window:{}};c.window.window=c.window;vm.createContext(c);for(const f of fs.readdirSync('content/pages').filter(x=>x.endsWith('.js')).sort())vm.runInContext(fs.readFileSync('content/pages/'+f,'utf8'),c);const pages=c.window.LVD_PAGES;
const cl=s=>String(s||'').replace(/\s+/g,' ').trim();const s1=s=>cl(s).split(/(?<=[.!?])\s+/)[0]||cl(s);
for(const [slug,p] of Object.entries(pages)){
 const a=p.advancedStudy||{},d=p.deepDive||{},m=p.mastery||{};const hs=(p.officialOutline||p.topicDetails?.map(x=>x.title)||[]).filter(Boolean);const h0=hs[0]||p.title,hm=hs[Math.floor(hs.length/2)]||h0,hl=hs[hs.length-1]||hm;const pool=[a.mechanismChain,a.runtimeTrace,a.ownership,a.apiBoundary,a.diagnosticPlaybook,a.failureContract,a.misconception,d.mechanism,d.boundary,d.diagnostic,d.misconception,m.usage,m.pitfalls,p.summary].filter(Boolean);
 // Visible checkpoints no stock scaffolding.
 p.checkpoints=[`${p.title}: ${s1(a.mechanismChain||p.summary)}`,`${p.title}: ${s1(a.ownership||d.boundary||p.summary)}`,`${p.title}: ${s1(a.diagnosticPlaybook||d.diagnostic||p.summary)}`,`${p.title}: ${s1(a.failureContract||a.misconception||p.summary)}`];
 // Replace generic interview prompts but preserve the first page-authored question.
 const old=p.interviewQA||[];const uniqueQs=[
  old[0]?.question||`${p.title}: mechanism cốt lõi là gì?`,
  `${p.title}: signal nào xác nhận failure ở “${hm}”?`,
  `So “${h0}” và “${hl}” trong ${p.title}: owner đổi ở đâu?`,
  `${p.title}: workload tăng thì assumption nào dễ vỡ?`,
  `${p.title}: nối API surface với mechanism bên dưới như thế nào?`,
  `${p.title}: framework sở hữu gì, application sở hữu gì?`,
  `${p.title}: diagnostic path ngắn nhất để loại trừ hypothesis sai?`,
  `${p.title}: bỏ convenience/framework primitive thì phải tự xây responsibility nào?`,
  `${p.title}: evidence nào đủ mạnh để quyết định fix?`,
  `${p.title}: dạy lại flow cho junior bằng ba checkpoint nào?`
 ];
 p.interviewQA=uniqueQs.map((question,i)=>({
   question,
   expectedAnswer:`${p.title}: ${s1(pool[(i*2+1)%pool.length])} ${s1(pool[(i*2+6)%pool.length])}`,
   seniorSignal:`${p.title}: ${s1(pool[(i*2+3)%pool.length])}`,
   followUp:`${p.title}: giả sử “${s1(pool[(i*2+8)%pool.length])}” không còn đúng; bạn đổi test hoặc observability nào?`
 }));
 // Case-lens section now only summarizes unique root cause/decision, not generic scenario template.
 const c0=p.caseStudies?.[0];
 p.sections=(p.sections||[]).map(([h,b])=>h.startsWith('Case lens')?[h,`${cl(c0?.rootCause||a.failureContract||'')} ${cl(c0?.decision||a.ownership||'')}`]:[h,b]);
 const fp=path.join('content/pages',`${slug}.js`);fs.writeFileSync(fp,`window.LVD_PAGES=window.LVD_PAGES||{};\nwindow.LVD_PAGES[${JSON.stringify(slug)}]=${JSON.stringify(p,null,2)};\n`);
}
console.log('v11d rewritten');
