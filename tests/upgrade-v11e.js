const fs=require('fs'),vm=require('vm'),path=require('path');const c={window:{}};c.window.window=c.window;vm.createContext(c);for(const f of fs.readdirSync('content/pages').filter(x=>x.endsWith('.js')).sort())vm.runInContext(fs.readFileSync('content/pages/'+f,'utf8'),c);const pages=c.window.LVD_PAGES;
const cl=s=>String(s||'').replace(/\s+/g,' ').trim();const s1=s=>cl(s).split(/(?<=[.!?])\s+/)[0]||cl(s);
for(const [slug,p] of Object.entries(pages)){
 const a=p.advancedStudy||{},d=p.deepDive||{},m=p.mastery||{};const hs=(p.officialOutline||p.topicDetails?.map(x=>x.title)||[]).filter(Boolean);const h0=hs[0]||p.title,hm=hs[Math.floor(hs.length/2)]||h0,hl=hs[hs.length-1]||hm;const first=p.codeSamples?.[0];
 if(p.level!=='Official Laravel 13'){
   const flow=(p.flow?.nodes||[]).map(n=>Array.isArray(n)?n.join(' → '):String(n)).slice(0,5).join(' → ');
   d.diagnostic=`${p.title}: bắt đầu từ failure “${s1(d.misconception||a.misconception||m.pitfalls||p.summary)}”. Boundary cần soi: ${s1(d.boundary||a.ownership||p.summary)}${first?` Code seam: ${first.title}.`:''}`;
   a.diagnosticPlaybook=d.diagnostic;
   if(flow)a.runtimeTrace=`${p.title} runtime map: ${flow}. ${s1(a.mechanismChain||d.mechanism||p.summary)}`;
   m.interview=`${p.title}: giải thích mechanism “${s1(a.mechanismChain||d.mechanism||p.summary)}”, rồi defend boundary “${s1(a.ownership||d.boundary||p.summary)}”.`;
 }
 // Normalize both cases around page-specific knowledge without stock architecture boilerplate.
 p.caseStudies=(p.caseStudies||[]).map((cs,idx)=>{
   const incident=idx===0;const code=p.codeSamples?.[idx%Math.max(1,p.codeSamples?.length||1)];
   return {...cs,
    rootCause:`${p.title}: ${s1(a.mechanismChain||d.mechanism||p.summary)} Failure focus: ${s1(a.failureContract||a.misconception||d.misconception||m.pitfalls||p.summary)}`,
    decision:`${p.title}: owner là “${s1(a.ownership||d.boundary||p.summary)}”. Integration choice: ${s1(a.apiBoundary||m.usage||p.summary)}`,
    solution:[
      `${p.title} mechanism: ${s1(a.mechanismChain||d.mechanism||p.summary)}`,
      `${p.title} evidence: ${s1(a.diagnosticPlaybook||d.diagnostic||p.summary)}`,
      `${p.title} boundary: ${s1(a.ownership||d.boundary||p.summary)}`,
      `${p.title} failure: ${s1(a.failureContract||a.misconception||m.pitfalls||p.summary)}`
    ],
    verification:[
      `${p.title} / ${h0}: kiểm precondition hoặc entry contract.`,
      `${p.title} / ${hm}: assert state, handoff hoặc side effect trung gian.`,
      `${p.title} / ${hl}: assert observable result và failure path.${code?` Seam tham chiếu: ${code.title}.`:''}`
    ],
    tradeoffs:[
      `${p.title}: ${s1(m.usage||a.apiBoundary||p.summary)}`,
      `${p.title}: ${s1(m.pitfalls||a.misconception||p.summary)}`,
      `${p.title}: ${s1(a.ownership||d.boundary||p.summary)}`
    ],
    interview:`${p.title}: ${incident?'incident answer phải nối symptom với evidence và owner':'design answer phải nối constraint với boundary, cost và test seam'}.`
   };
 });
 // Refresh advanced diagnostic production answers after extended rewrite.
 const pool=[a.mechanismChain,a.runtimeTrace,a.ownership,a.apiBoundary,a.diagnosticPlaybook,a.failureContract,a.misconception,d.mechanism,d.boundary,d.diagnostic,d.misconception,m.usage,m.pitfalls,p.summary].filter(Boolean);
 p.advancedStudy.productionQA=(p.advancedStudy.productionQA||[]).map((q,i)=>({...q,answer:`${p.title}: ${s1(pool[(i*3+4)%pool.length])} ${s1(pool[(i*3+9)%pool.length])}`}));
 // Refresh visible sections after updates.
 const c0=p.caseStudies?.[0];
 p.sections=(p.sections||[]).map(([h,b])=>{
   if(h.startsWith('Interview reasoning')) return [h,`${cl(m.interview||'')} ${cl(a.diagnosticPlaybook||'')}`];
   if(h.startsWith('Case lens')) return [h,`${cl(c0?.rootCause||'')} ${cl(c0?.decision||'')}`];
   return [h,b];
 });
 const fp=path.join('content/pages',`${slug}.js`);fs.writeFileSync(fp,`window.LVD_PAGES=window.LVD_PAGES||{};\nwindow.LVD_PAGES[${JSON.stringify(slug)}]=${JSON.stringify(p,null,2)};\n`);
}
console.log('v11e rewritten');
