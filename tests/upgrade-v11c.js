const fs=require('fs'),vm=require('vm'),path=require('path');const c={window:{}};c.window.window=c.window;vm.createContext(c);for(const f of fs.readdirSync('content/pages').filter(x=>x.endsWith('.js')).sort())vm.runInContext(fs.readFileSync('content/pages/'+f,'utf8'),c);const pages=c.window.LVD_PAGES;
const cl=s=>String(s||'').replace(/\s+/g,' ').trim();const s1=s=>cl(s).split(/(?<=[.!?])\s+/)[0]||cl(s);
function lens(h){const x=h.toLowerCase();if(/config|install|environment|provider/.test(x))return 'bootstrap/configuration';if(/bind|inject|resolve|contract/.test(x))return 'dependency resolution';if(/route|middleware|request|response|controller|url/.test(x))return 'HTTP dispatch';if(/auth|policy|gate|password|csrf|hash|encrypt|verification/.test(x))return 'trust/authorization';if(/transaction|query|database|migration|seed|redis|mongo|pagination/.test(x))return 'persistence consistency';if(/relationship|eloquent|cast|mutator|resource|serializ|factor/.test(x))return 'ORM/model mapping';if(/queue|job|retry|batch|backoff/.test(x))return 'async delivery';if(/cache|rate|lock/.test(x))return 'shared state';if(/event|broadcast|notification|mail/.test(x))return 'delivery/event';if(/test|mock|fake|browser|dusk/.test(x))return 'verification';if(/agent|prompt|tool|embedding|mcp|ai|model/.test(x))return 'AI/tool boundary';if(/view|blade|vite|asset/.test(x))return 'presentation/build';if(/file|storage|image/.test(x))return 'I/O transformation';if(/process|concurr|schedule/.test(x))return 'process lifecycle';return 'runtime behavior'}
for(const [slug,p] of Object.entries(pages)){
 const a=p.advancedStudy||{},d=p.deepDive||{},m=p.mastery||{};const pool=[a.mechanismChain,a.runtimeTrace,a.ownership,a.apiBoundary,a.diagnosticPlaybook,a.failureContract,a.misconception,d.mechanism,d.boundary,d.diagnostic,d.misconception,m.usage,m.pitfalls,p.summary].filter(Boolean);
 // Per-topic prose: no long shared scaffold; page/heading-specific knowledge dominates every sentence.
 p.topicDetails=(p.topicDetails||[]).map((t,i,arr)=>{const x=pool[(i*2)%pool.length],y=pool[(i*2+5)%pool.length];const prev=i?arr[i-1].title:null,next=i<arr.length-1?arr[i+1].title:null;let body=`${p.title} · ${t.title}. Focus: ${lens(t.title)}. ${s1(x)} ${s1(y)}`;if(prev)body+=` Trước: ${prev}.`;if(next)body+=` Sau: ${next}.`;return {...t,body,checkpoint:`${t.title}: owner nào giữ ${lens(t.title)}, state/output nào phải nhìn?`,checkpointAnswer:`${p.title} · ${t.title}. ${s1(x)} Evidence: ${s1(y)}`}});
 // Compact, non-template revision prompts.
 const hs=(p.officialOutline||p.topicDetails.map(x=>x.title)).filter(Boolean);const h0=hs[0]||p.title,hm=hs[Math.floor(hs.length/2)]||h0,hl=hs[hs.length-1]||hm;
 p.revisionQA={
  recall:[
   {question:`${p.title}: purpose, owner, output?`,answer:`${s1(p.summary)} ${s1(a.ownership||d.boundary||'')} ${s1(a.runtimeTrace||'')}`},
   {question:`So “${h0}” với “${hm}” trong ${p.title}.`,answer:`${s1(a.mechanismChain||p.summary)} Runtime anchor: ${s1(a.runtimeTrace||'')}`},
   {question:`Failure nào của ${p.title} đáng nhớ nhất?`,answer:`${s1(a.failureContract||a.misconception||m.pitfalls||p.summary)} ${s1(a.diagnosticPlaybook||'')}`}
  ],
  explain:[
   {question:`${p.title}: vì sao mechanism này tồn tại?`,answer:`${s1(a.mechanismChain||d.mechanism||p.summary)} ${s1(a.ownership||d.boundary||'')}`},
   {question:`Trace ${p.title}: điểm debug khó nhất ở đâu?`,answer:`${s1(a.runtimeTrace||p.summary)} ${s1(a.diagnosticPlaybook||d.diagnostic||'')}`},
   {question:`Misconception nào làm dùng sai ${p.title}?`,answer:`${s1(a.misconception||d.misconception||m.pitfalls||p.summary)} ${s1(a.failureContract||'')}`}
  ],
  apply:[
   {question:`Incident ${p.title}: lấy evidence nào trước?`,answer:`${s1(a.diagnosticPlaybook||d.diagnostic||p.summary)} ${s1(a.runtimeTrace||'')}`},
   {question:`Regression test cho ${p.title} đặt ở đâu?`,answer:`${s1(a.ownership||d.boundary||p.summary)} ${s1(a.failureContract||'')}`},
   {question:`Khi nào dừng thêm abstraction quanh ${p.title}?`,answer:`${s1(a.misconception||m.pitfalls||p.summary)} ${s1(a.ownership||'')}`}
  ]
 };
 p.checkpointQA=[p.revisionQA.recall[0],p.revisionQA.explain[1],p.revisionQA.apply[0]];
 // Expert checklist is specific to the page instead of six global sentences.
 p.expertChecklist=[
  `${p.title} / mechanism: ${s1(a.mechanismChain||d.mechanism||p.summary)}`,
  `${p.title} / ownership: ${s1(a.ownership||d.boundary||p.summary)}`,
  `${p.title} / runtime: ${s1(a.runtimeTrace||p.summary)}`,
  `${p.title} / evidence: ${s1(a.diagnosticPlaybook||d.diagnostic||p.summary)}`,
  `${p.title} / failure: ${s1(a.failureContract||m.pitfalls||p.summary)}`,
  `${p.title} / misconception: ${s1(a.misconception||d.misconception||p.summary)}`
 ];
 // Interview meta fields: use only page-specific material.
 p.interviewQA=(p.interviewQA||[]).map((q,i)=>({...q,
   seniorSignal:`${p.title}: ${s1(pool[(i*2+3)%pool.length])}`,
   followUp:`${p.title}: nếu “${s1(pool[(i*2+6)%pool.length])}” thay đổi, bạn kiểm lại behavior nào?`
 }));
 // Rewrite official generic case studies. Extended hand-written cases are retained.
 const generic=p.level==='Official Laravel 13';
 if(generic){
   const first=p.codeSamples?.[0], second=p.codeSamples?.[1];const issue0=(p.caseStudies?.[0]?.title||`Incident ${p.title}`).replace(/^Incident review\s*[—-]\s*/,'');
   const issue1=(p.caseStudies?.[1]?.title||`Design review ${p.title}`).replace(/^Design review\s*[—-]\s*/,'');
   p.caseStudies=[
    {
     title:`Incident lab — ${issue0}`,
     scenario:`${p.title}: ${issue0}. ${s1(a.failureContract||m.pitfalls||p.summary)}`,
     symptoms:[s1(a.failureContract||m.pitfalls||p.summary),s1(a.misconception||d.misconception||p.summary),s1(a.ownership||d.boundary||p.summary)],
     evidence:[s1(a.diagnosticPlaybook||d.diagnostic||p.summary),s1(a.runtimeTrace||p.summary),s1(a.apiBoundary||p.summary),first?`${first.title}: ${s1(first.explanation)}`:`${h0}: kiểm state/output tại boundary tương ứng.`],
     tasks:[`Vẽ ${p.title} từ ${h0} đến ${hl}; đánh dấu nơi symptom xuất hiện.`,`Dùng diagnostic evidence của ${p.title} để bác bỏ ít nhất hai giả thuyết.`,`Chọn owner từ boundary “${s1(a.ownership||d.boundary||p.summary)}”.`,`Thiết kế test tái hiện đúng failure “${s1(a.failureContract||m.pitfalls||p.summary)}”.`],
     rootCause:`${s1(a.mechanismChain||d.mechanism||p.summary)} ${s1(a.failureContract||a.misconception||p.summary)}`,
     decision:`${s1(a.ownership||d.boundary||p.summary)} ${s1(a.apiBoundary||p.summary)}`,
     solution:[s1(a.mechanismChain||d.mechanism||p.summary),s1(a.diagnosticPlaybook||d.diagnostic||p.summary),s1(a.misconception||d.misconception||p.summary)],
     verification:[`${h0}: assert entry/contract trước khi đi sâu.`,`${hm}: kiểm state hoặc side effect ở giữa flow.`,`${hl}: assert observable outcome/failure của ${p.title}.`],
     tradeoffs:[s1(m.usage||a.apiBoundary||p.summary),s1(m.pitfalls||a.failureContract||p.summary),s1(a.ownership||d.boundary||p.summary)],
     interview:`${p.title}: trình bày incident bằng mechanism → evidence → owner → fix → regression test.`
    },
    {
     title:`Design lab — ${issue1}`,
     scenario:`${p.title}: ${issue1}. Review phải bảo vệ boundary “${s1(a.ownership||d.boundary||p.summary)}”.`,
     symptoms:[s1(a.misconception||d.misconception||p.summary),s1(m.pitfalls||a.failureContract||p.summary),s1(a.apiBoundary||p.summary)],
     evidence:[s1(a.ownership||d.boundary||p.summary),s1(a.apiBoundary||p.summary),second?`${second.title}: ${s1(second.explanation)}`:s1(a.mechanismChain||p.summary)],
     tasks:[`So sánh direct Laravel usage với một application boundary cho ${p.title}.`,`Nêu constraint khiến design hiện tại đúng hoặc sai.`,`Chứng minh lựa chọn bằng test/observability thay vì “best practice”.`,`Nêu điều kiện cụ thể để revisit design của ${p.title}.`],
     rootCause:`${s1(a.misconception||d.misconception||p.summary)} ${s1(a.ownership||d.boundary||p.summary)}`,
     decision:`${s1(a.apiBoundary||p.summary)} ${s1(a.ownership||d.boundary||p.summary)}`,
     solution:[s1(m.usage||a.apiBoundary||p.summary),s1(a.ownership||d.boundary||p.summary),s1(a.failureContract||m.pitfalls||p.summary)],
     verification:[`${p.title}: contract test cho boundary sở hữu behavior.`,`${p.title}: feature/integration test cho framework wiring.`,`${p.title}: regression test cho “${s1(a.failureContract||m.pitfalls||p.summary)}”.`],
     tradeoffs:[s1(m.usage||p.summary),s1(m.pitfalls||a.misconception||p.summary),s1(a.apiBoundary||p.summary)],
     interview:`${p.title}: defend design bằng constraints, failure semantics và evidence.`
    }
   ];
 }
 // Sections refreshed after case rewrite; no generic trade-off arrays.
 const c0=p.caseStudies?.[0],first=p.codeSamples?.[0];
 p.sections=[
  ['Mental model — nắm đúng bản chất',`${cl(p.summary)} ${cl(p.memoryAnchors?.[0]||m.memory||'')}`],
  ['Mechanism — framework thực sự làm gì',`${cl(a.mechanismChain||d.mechanism||'')} ${cl(a.runtimeTrace||'')}`],
  ['Boundary & ownership — ai chịu trách nhiệm',`${cl(a.ownership||d.boundary||'')} ${cl(a.apiBoundary||'')}`],
  ['Production reasoning — debug bằng evidence',`${cl(a.diagnosticPlaybook||d.diagnostic||'')} ${cl(a.failureContract||'')}`],
  ['API / code — nối lý thuyết với cách dùng',`${first?`${first.title}. `:''}${cl(a.apiBoundary||m.usage||a.mechanismChain||p.summary)}`],
  ['Misconception & trade-off — nơi dễ hiểu sai',`${cl(a.misconception||d.misconception||'')} ${cl(m.pitfalls||'')}`],
  ['Interview reasoning — trả lời có chứng cứ',`${cl(m.interview||'')} ${cl(a.diagnosticPlaybook||'')}`],
  ['Case lens — biến kiến thức thành quyết định',`${cl(c0?.scenario||'')} ${cl(c0?.rootCause||'')} ${cl(c0?.decision||'')}`]
 ].filter(x=>x[1].length>30);
 const fp=path.join('content/pages',`${slug}.js`);fs.writeFileSync(fp,`window.LVD_PAGES=window.LVD_PAGES||{};\nwindow.LVD_PAGES[${JSON.stringify(slug)}]=${JSON.stringify(p,null,2)};\n`);
}
console.log('v11c rewritten',Object.keys(pages).length);
