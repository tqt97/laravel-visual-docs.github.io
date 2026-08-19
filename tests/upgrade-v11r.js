const fs=require('fs'),path=require('path'); const dir=path.join(process.cwd(),'content/pages');
function cut(s,n=150){s=String(s||'').replace(/\s+/g,' ').trim(); return s.length>n?s.slice(0,n).replace(/\s+\S*$/,'')+'…':s;}
function parse(full){const txt=fs.readFileSync(full,'utf8'); const m=txt.match(/window\.LVD_PAGES\["([^"]+)"\]=(\{[\s\S]*\});\s*$/); return [m[1],JSON.parse(m[2])];}
function data(p){const a=p.advancedStudy||{},d=p.deepDive||{},m=p.mastery||{}; return {mech:cut(a.mechanismChain||d.mechanism||p.summary),owner:cut(a.ownership||d.boundary||m.boundary||p.summary),fail:cut(a.failureContract||a.misconception||d.misconception||m.pitfall||p.summary),ev:cut(a.diagnosticPlaybook||d.diagnostic||m.debugging||p.summary),api:cut(a.apiBoundary||((p.codeSamples||[])[0]||{}).title||p.summary),mem:cut((p.memoryAnchors||[])[0]||m.memory||p.summary,110)};}
for(const f of fs.readdirSync(dir).filter(x=>x.endsWith('.js'))){const full=path.join(dir,f);const [slug,p]=parse(full),k=data(p),t=p.title;
 p.caseStudies=[{
  title:`${t} · incident reasoning`,scenario:`${t} incident. ${k.fail}`,
  symptoms:[`${t} symptom A. Contract lệch tại owner.`,`${t} symptom B. ${k.fail}`,`${t} symptom C. ${k.owner}`],
  evidence:[`${t} evidence A. ${k.ev}`,`${t} evidence B. ${k.mech}`,`${t} evidence C. ${k.api}`],
  tasks:[`${t}: locate owner.`,`${t}: reconstruct timeline.`,`${t}: reproduce smallest failure.`,`${t}: pin regression contract.`],
  rootCause:`${t} root cause. ${k.mech} ${k.fail}`,decision:`${t} correction boundary. ${k.owner} ${k.api}`,
  solution:[`${t} correction A. Restore owner contract.`,`${t} correction B. ${k.api}`,`${t} correction C. ${k.ev}`],
  verification:[`${t}: pre-fix reproduction.`,`${t}: post-fix contract assertion.`,`${t}: failure-path regression.`],
  tradeoffs:[`${t}: correctness cost. ${k.fail}`,`${t}: boundary cost. ${k.owner}`,`${t}: observability cost. ${k.ev}`],
  interview:`${t} incident lens. ${k.mem}`
 },{
  title:`${t} · design reasoning`,scenario:`${t} design pressure. ${k.owner}`,
  symptoms:[`${t} design smell A. Responsibility unclear.`,`${t} design smell B. ${k.api}`,`${t} design smell C. ${k.fail}`],
  evidence:[`${t} design evidence A. ${k.mech}`,`${t} design evidence B. ${k.ev}`],
  tasks:[`${t}: compare boundaries.`,`${t}: quantify indirection cost.`,`${t}: choose a test seam.`,`${t}: define revisit signal.`],
  rootCause:`${t} design diagnosis. ${k.owner} ${k.mech}`,decision:`${t} design choice. ${k.api} ${k.owner}`,
  solution:[`${t} design move A. Preserve dependency direction.`,`${t} design move B. ${k.fail}`,`${t} design move C. ${k.mech}`],
  verification:[`${t}: owner contract test.`,`${t}: API integration test.`,`${t}: design-failure regression.`],
  tradeoffs:[`${t}: simplicity axis. ${k.owner}`,`${t}: isolation axis. ${k.fail}`,`${t}: maintenance axis. ${k.api}`],
  interview:`${t} design lens. ${k.mem}`
 }];
 const old=p.interviewQA||[]; const axes=[
  [`${t}: explain mechanism “${cut(k.mech,95)}”.`,`Mechanism: ${k.mech}`],
  [`${t}: identify owner behind “${cut(k.owner,90)}”.`,`Ownership: ${k.owner}`],
  [`${t}: diagnose failure “${cut(k.fail,90)}”.`,`Failure reasoning: ${k.fail} Evidence: ${k.ev}`],
  [`${t}: trace runtime from API seam “${cut(k.api,90)}”.`,`Trace from seam: ${k.api} Mechanism: ${k.mech}`],
  [`${t}: what evidence would falsify your first hypothesis?`,`Evidence model: ${k.ev}`],
  [`${t}: where can application code violate the framework boundary?`,`Boundary model: ${k.owner} Integration seam: ${k.api}`],
  [`${t}: choose a regression test for “${cut(k.fail,85)}”.`,`Regression target: ${k.fail} Assert at owner: ${k.owner}`],
  [`${t}: defend direct framework use versus another abstraction.`,`Decision inputs: ${k.api} ${k.owner} Cost signal: ${k.fail}`],
  [`${t}: which production signal changes your design decision?`,`Production signal: ${k.ev} Revisit when: ${k.fail}`],
  [`${t}: teach the concept using memory cue “${cut(k.mem,85)}”.`,`Teaching answer: ${k.mem} Connect it to mechanism: ${k.mech}`]
 ];
 p.interviewQA=axes.map((x,i)=>({question:x[0],expectedAnswer:x[1],seniorSignal:`${t} senior signal ${i+1}. ${[k.mech,k.owner,k.ev,k.fail,k.api][i%5]}`,followUp:`${t} follow-up ${i+1}. Change one assumption in: ${[k.fail,k.owner,k.api,k.ev][i%4]}`}));
 // Rewrite revision QA prompts to include the page's actual knowledge instead of shared templates.
 p.revisionQA={
  recall:[{question:`${t}: state the core mechanism in one sentence.`,answer:k.mech},{question:`${t}: name the owning boundary.`,answer:k.owner},{question:`${t}: name the main failure contract.`,answer:k.fail}],
  explain:[{question:`${t}: connect mechanism to API seam “${cut(k.api,80)}”.`,answer:`${k.mech} ${k.api}`},{question:`${t}: explain why this diagnostic evidence matters.`,answer:k.ev},{question:`${t}: explain the memory cue “${cut(k.mem,80)}”.`,answer:`${k.mem} ${k.mech}`}],
  apply:[{question:`${t}: production behavior diverges; what do you inspect first?`,answer:`${k.ev} Owner: ${k.owner}`},{question:`${t}: when should the boundary be reconsidered?`,answer:`Reconsider around failure pressure: ${k.fail}`},{question:`${t}: what would you regression-test after a fix?`,answer:`Assert owner contract: ${k.owner} Failure path: ${k.fail}`}]
 };
 fs.writeFileSync(full,`window.LVD_PAGES=window.LVD_PAGES||{};\nwindow.LVD_PAGES[${JSON.stringify(slug)}]=${JSON.stringify(p,null,2)};\n`);
}
