const fs=require('fs'),vm=require('vm'),path=require('path');const c={window:{}};c.window.window=c.window;vm.createContext(c);for(const f of fs.readdirSync('content/pages').filter(x=>x.endsWith('.js')).sort())vm.runInContext(fs.readFileSync('content/pages/'+f,'utf8'),c);const pages=c.window.LVD_PAGES;const cl=s=>String(s||'').replace(/\s+/g,' ').trim();const noEnd=s=>cl(s).replace(/[.!?]+$/,'');
function frag(s,n=22){let w=noEnd(s).split(/\s+/);if(w.length<=n)return w.join(' ');return w.slice(0,n).join(' ')+'…'}
for(const [slug,p] of Object.entries(pages)){
 const a=p.advancedStudy||{},d=p.deepDive||{},m=p.mastery||{};const pool=[a.mechanismChain,a.runtimeTrace,a.ownership,a.apiBoundary,a.diagnosticPlaybook,a.failureContract,a.misconception,d.mechanism,d.boundary,d.diagnostic,d.misconception,m.usage,m.pitfalls,p.summary].filter(Boolean);
 p.topicDetails=(p.topicDetails||[]).map((t,i,arr)=>{const x=pool[(i*2)%pool.length],y=pool[(i*2+5)%pool.length];const prev=i?arr[i-1].title:null,next=i<arr.length-1?arr[i+1].title:null;const body=`${p.title} · ${t.title}. Trọng tâm heading: ${frag(x,18)}; evidence/failure lens: ${frag(y,18)}.${prev?` Input context: ${prev}.`:''}${next?` Handoff kế: ${next}.`:''}`;const checkpointAnswer=`${p.title} · ${t.title}: owner/state được suy từ “${frag(x,16)}”; signal kiểm chứng là “${frag(y,16)}”.`;return {...t,body,checkpointAnswer};});
 // Make 8 deep sections editorially distinct; avoid copying long canonical sentences verbatim.
 const code=p.codeSamples||[],case0=p.caseStudies?.[0],iv=p.interviewQA?.[0];
 p.sections=[
  ['Mental model — nắm đúng bản chất',`${p.title}: ${frag(p.summary,28)}. Memory cue: ${frag(p.memoryAnchors?.[0]||m.memory||p.summary,16)}.`],
  ['Mechanism — framework thực sự làm gì',`Mechanism của ${p.title}: ${frag(a.mechanismChain||d.mechanism||p.summary,24)}; runtime map: ${frag(a.runtimeTrace||p.summary,24)}.`],
  ['Boundary & ownership — ai chịu trách nhiệm',`Ownership trong ${p.title}: ${frag(a.ownership||d.boundary||p.summary,24)}; integration seam: ${frag(a.apiBoundary||p.summary,22)}.`],
  ['Production reasoning — debug bằng evidence',`Diagnostic cho ${p.title}: ${frag(a.diagnosticPlaybook||d.diagnostic||p.summary,24)}; failure cần loại trừ: ${frag(a.failureContract||m.pitfalls||p.summary,22)}.`],
  ['API / code — nối lý thuyết với cách dùng',`${p.title} code seam${code[0]?` “${code[0].title}”`:''}: ${frag(code[0]?.explanation||a.apiBoundary||m.usage||p.summary,28)}.`],
  ['Misconception & trade-off — nơi dễ hiểu sai',`${p.title} misconception: ${frag(a.misconception||d.misconception||p.summary,24)}; practical cost: ${frag(m.pitfalls||a.failureContract||p.summary,22)}.`],
  ['Interview reasoning — trả lời có chứng cứ',`${p.title} interview lens: ${frag(m.interview||iv?.expectedAnswer||p.summary,25)}; proof point: ${frag(a.diagnosticPlaybook||p.summary,20)}.`],
  ['Case lens — biến kiến thức thành quyết định',`${p.title} case conclusion: ${frag(case0?.rootCause||a.failureContract||p.summary,24)}; boundary decision: ${frag(case0?.decision||a.ownership||p.summary,24)}.`]
 ];
 const fp=path.join('content/pages',`${slug}.js`);fs.writeFileSync(fp,`window.LVD_PAGES=window.LVD_PAGES||{};\nwindow.LVD_PAGES[${JSON.stringify(slug)}]=${JSON.stringify(p,null,2)};\n`);
}
console.log('v11n rewritten');
