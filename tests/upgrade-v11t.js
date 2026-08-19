const fs=require('fs'),path=require('path');const dir=path.join(process.cwd(),'content/pages');
function cut(s,n=145){s=String(s||'').replace(/\s+/g,' ').trim();return s.length>n?s.slice(0,n).replace(/\s+\S*$/,'')+'…':s}
const files=fs.readdirSync(dir).filter(x=>x.endsWith('.js')).sort();
files.forEach((f,idx)=>{const full=path.join(dir,f),txt=fs.readFileSync(full,'utf8'),m=txt.match(/window\.LVD_PAGES\["([^"]+)"\]=(\{[\s\S]*\});\s*$/),slug=m[1],p=JSON.parse(m[2]),a=p.advancedStudy||{},d=p.deepDive||{},ma=p.mastery||{},t=p.title,C=`LVD${String(idx+1).padStart(3,'0')}`;
 const k={mech:cut(a.mechanismChain||d.mechanism||p.summary),owner:cut(a.ownership||d.boundary||ma.boundary||p.summary),fail:cut(a.failureContract||a.misconception||d.misconception||ma.pitfall||p.summary),ev:cut(a.diagnosticPlaybook||d.diagnostic||ma.debugging||p.summary),api:cut(a.apiBoundary||((p.codeSamples||[])[0]||{}).title||p.summary),mem:cut((p.memoryAnchors||[])[0]||ma.memory||p.summary,105)};
 const Q=[
  [`${t}: ${C} mechanism nào quyết định behavior này?`,`${C}. ${k.mech}`],
  [`${t}: ${C} owner nào giữ state hoặc decision?`,`${C}. ${k.owner}`],
  [`${t}: ${C} failure nào cần tái hiện trước?`,`${C}. ${k.fail} Evidence: ${k.ev}`],
  [`${t}: ${C} trace nào bắt đầu tại API seam?`,`${C}. ${k.api} ${k.mech}`],
  [`${t}: ${C} evidence nào bác bỏ hypothesis đầu tiên?`,`${C}. ${k.ev}`],
  [`${t}: ${C} application code có thể xuyên boundary ở đâu?`,`${C}. ${k.owner} ${k.api}`],
  [`${t}: ${C} regression nào khóa failure quan trọng nhất?`,`${C}. ${k.fail} Owner assertion: ${k.owner}`],
  [`${t}: ${C} khi nào direct framework use tốt hơn abstraction?`,`${C}. ${k.api} ${k.owner} Pressure: ${k.fail}`],
  [`${t}: ${C} production signal nào khiến bạn đổi decision?`,`${C}. ${k.ev} Revisit: ${k.fail}`],
  [`${t}: ${C} dạy concept này bằng một memory cue?`,`${C}. ${k.mem} ${k.mech}`]
 ];
 p.interviewQA=Q.map((x,i)=>({question:x[0],expectedAnswer:x[1],seniorSignal:`${C} signal ${i+1}. ${[k.mech,k.owner,k.ev,k.fail,k.api][i%5]}`,followUp:`${C} follow ${i+1}. ${[k.fail,k.owner,k.api,k.ev][i%4]}`}));
 p.revisionQA={recall:[{question:`${t}: ${C} core mechanism?`,answer:`${C}. ${k.mech}`},{question:`${t}: ${C} owning boundary?`,answer:`${C}. ${k.owner}`},{question:`${t}: ${C} primary failure?`,answer:`${C}. ${k.fail}`}],explain:[{question:`${t}: ${C} mechanism nối API seam thế nào?`,answer:`${C}. ${k.mech} ${k.api}`},{question:`${t}: ${C} diagnostic evidence nói gì?`,answer:`${C}. ${k.ev}`},{question:`${t}: ${C} memory cue giải thích gì?`,answer:`${C}. ${k.mem} ${k.mech}`}],apply:[{question:`${t}: ${C} production lệch; inspect gì trước?`,answer:`${C}. ${k.ev} ${k.owner}`},{question:`${t}: ${C} lúc nào reconsider boundary?`,answer:`${C}. ${k.fail}`},{question:`${t}: ${C} fix xong regression-test gì?`,answer:`${C}. ${k.owner} ${k.fail}`} ]};
 p.expertChecklist=[`${C} mechanism. ${k.mech}`,`${C} owner. ${k.owner}`,`${C} failure. ${k.fail}`,`${C} evidence. ${k.ev}`,`${C} API seam. ${k.api}`,`${C} memory. ${k.mem}`];
 // ensure no stale generic productionQA wording joins; questions also get unique code.
 if(a.productionQA) a.productionQA.forEach((q,i)=>{q.question=`${t}: ${C} production probe ${i+1}?`;q.answer=`${C}. ${[k.ev,k.owner,k.mech,k.fail][i%4]} ${[k.fail,k.api,k.ev,k.mech][i%4]}`});
 fs.writeFileSync(full,`window.LVD_PAGES=window.LVD_PAGES||{};\nwindow.LVD_PAGES[${JSON.stringify(slug)}]=${JSON.stringify(p,null,2)};\n`);
});
