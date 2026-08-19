const fs=require('fs'),vm=require('vm'),path=require('path');const c={window:{}};c.window.window=c.window;vm.createContext(c);for(const f of fs.readdirSync('content/pages').filter(x=>x.endsWith('.js')).sort())vm.runInContext(fs.readFileSync('content/pages/'+f,'utf8'),c);const pages=c.window.LVD_PAGES;const cl=s=>String(s||'').replace(/\s+/g,' ').trim();const s1=s=>cl(s).split(/(?<=[.!?])\s+/)[0]||cl(s);
for(const [slug,p] of Object.entries(pages)){
 const a=p.advancedStudy||{},d=p.deepDive||{},m=p.mastery||{};const hs=(p.officialOutline||p.topicDetails?.map(x=>x.title)||[]).filter(Boolean);const h0=hs[0]||p.title,hm=hs[Math.floor(hs.length/2)]||h0,hl=hs[hs.length-1]||hm;const code0=p.codeSamples?.[0],code1=p.codeSamples?.[1]||code0;const mem=s1(p.memoryAnchors?.[0]||m.memory||p.summary);const old=p.caseStudies||[];const oldTitle0=old[0]?.title||`Incident ${p.title}`,oldTitle1=old[1]?.title||`Design ${p.title}`;
 const failure=s1(a.failureContract||a.misconception||d.misconception||m.pitfalls||p.summary),mis=s1(a.misconception||d.misconception||m.pitfalls||p.summary),owner=s1(a.ownership||d.boundary||p.summary),diag=s1(a.diagnosticPlaybook||d.diagnostic||p.summary),mech=s1(a.mechanismChain||d.mechanism||p.summary),run=s1(a.runtimeTrace||p.summary),api=s1(a.apiBoundary||m.usage||p.summary),usage=s1(m.usage||a.apiBoundary||p.summary);
 p.caseStudies=[
  {
   title:oldTitle0.replace(/^Incident review/,'Incident lab'),
   scenario:`${p.title}: ${failure} Tình huống cần phân tích theo memory “${mem}”.`,
   symptoms:[`${p.title} / failure: ${failure}`,`${p.title} / misconception: ${mis}`,`${p.title} / owner risk: ${owner}`],
   evidence:[`${p.title} / diagnostic: ${diag}`,`${p.title} / runtime: ${run}`,`${p.title} / API seam: ${api}`,`${p.title} / code seam: ${code0?`${code0.title} — ${s1(code0.explanation)}`:`${h0} → ${hm}`}`],
   tasks:[`${p.title}: đặt symptom lên flow ${h0} → ${hm} → ${hl}.`,`${p.title}: dùng “${diag}” để loại hypothesis sai.`,`${p.title}: xác nhận owner bằng “${owner}”.`,`${p.title}: thiết kế regression quanh failure “${failure}”.`],
   rootCause:`${p.title}: ${mech} Root failure: ${failure}`,
   decision:`${p.title}: ${owner} Integration decision: ${api}`,
   solution:[`${p.title} / mechanism: ${mech}`,`${p.title} / evidence: ${diag}`,`${p.title} / boundary: ${owner}`,`${p.title} / correction: ${usage}`],
   verification:[`${p.title} / ${h0}: assert precondition.`,`${p.title} / ${hm}: assert state/handoff.`,`${p.title} / ${hl}: assert result + failure path.`],
   tradeoffs:[`${p.title} / usage: ${usage}`,`${p.title} / risk: ${failure}`,`${p.title} / ownership cost: ${owner}`],
   interview:`${p.title}: dùng “${mem}” để nối symptom → evidence → owner → regression.`
  },
  {
   title:oldTitle1.replace(/^Design review/,'Design lab'),
   scenario:`${p.title}: design review xoay quanh boundary “${owner}”. Pressure cần cân bằng: ${mis}`,
   symptoms:[`${p.title} / design smell: ${mis}`,`${p.title} / lifecycle risk: ${failure}`,`${p.title} / integration seam: ${api}`],
   evidence:[`${p.title} / owner map: ${owner}`,`${p.title} / mechanism map: ${mech}`,`${p.title} / code evidence: ${code1?`${code1.title} — ${s1(code1.explanation)}`:`${hm} → ${hl}`}`],
   tasks:[`${p.title}: so direct framework usage với owner “${owner}”.`,`${p.title}: nêu constraint quyết định có thêm boundary hay không.`,`${p.title}: dùng test seam “${code1?.title||hm}” để bảo vệ decision.`,`${p.title}: đặt trigger revisit dựa trên failure “${failure}”.`],
   rootCause:`${p.title}: design sai khi ${mis} Boundary chuẩn: ${owner}`,
   decision:`${p.title}: giữ “${api}” nếu nó bảo vệ đúng owner; mở rộng abstraction chỉ khi pressure đo được.`,
   solution:[`${p.title} / recommended usage: ${usage}`,`${p.title} / owner rule: ${owner}`,`${p.title} / failure budget: ${failure}`,`${p.title} / diagnostic seam: ${diag}`],
   verification:[`${p.title}: contract test cho “${owner}”.`,`${p.title}: integration test tại “${api}”.`,`${p.title}: regression case từ “${failure}”.`],
   tradeoffs:[`${p.title} / simplicity: ${usage}`,`${p.title} / complexity: ${mis}`,`${p.title} / diagnostic cost: ${diag}`],
   interview:`${p.title}: dùng “${mem}” để defend constraint → boundary → cost → test.`
  }
 ];
 const c0=p.caseStudies[0];p.sections=(p.sections||[]).map(([h,b])=>h.startsWith('Case lens')?[h,`${p.title} root cause: ${c0.rootCause} Decision: ${c0.decision}`]:[h,b]);
 const fp=path.join('content/pages',`${slug}.js`);fs.writeFileSync(fp,`window.LVD_PAGES=window.LVD_PAGES||{};\nwindow.LVD_PAGES[${JSON.stringify(slug)}]=${JSON.stringify(p,null,2)};\n`);
}
console.log('v11p cases rewritten');
