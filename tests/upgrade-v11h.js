const fs=require('fs'),vm=require('vm'),path=require('path');const c={window:{}};c.window.window=c.window;vm.createContext(c);for(const f of fs.readdirSync('content/pages').filter(x=>x.endsWith('.js')).sort())vm.runInContext(fs.readFileSync('content/pages/'+f,'utf8'),c);const pages=c.window.LVD_PAGES;const cl=s=>String(s||'').replace(/\s+/g,' ').trim();const s1=s=>cl(s).split(/(?<=[.!?])\s+/)[0]||cl(s);
for(const [slug,p] of Object.entries(pages)){
 const a=p.advancedStudy||{},d=p.deepDive||{},m=p.mastery||{};const pool=[a.mechanismChain,a.runtimeTrace,a.ownership,a.apiBoundary,a.diagnosticPlaybook,a.failureContract,a.misconception,d.mechanism,d.boundary,d.diagnostic,d.misconception,m.usage,m.pitfalls,p.summary].filter(Boolean);
 p.interviewQA=(p.interviewQA||[]).map((q,i)=>({...q,followUp:`${p.kind} · ${p.title}: đổi assumption “${s1(pool[(i*2+8)%pool.length])}”. Test hay signal nào cần thay?`}));
 const hs=(p.officialOutline||p.topicDetails?.map(x=>x.title)||[]).filter(Boolean);const h0=hs[0]||p.title,hm=hs[Math.floor(hs.length/2)]||h0,hl=hs[hs.length-1]||hm;
 p.learningGoals=[
  `${p.title}: diễn giải mental model “${s1(p.summary)}”.`,
  `${p.title}: trace ${h0} → ${hm} → ${hl}; đánh dấu state/ownership handoff.`,
  `${p.title}: debug bằng “${s1(a.diagnosticPlaybook||d.diagnostic||p.summary)}”.`,
  `${p.title}: phản biện “${s1(a.misconception||d.misconception||p.summary)}”.`
 ];
 const fp=path.join('content/pages',`${slug}.js`);fs.writeFileSync(fp,`window.LVD_PAGES=window.LVD_PAGES||{};\nwindow.LVD_PAGES[${JSON.stringify(slug)}]=${JSON.stringify(p,null,2)};\n`);
}
console.log('v11h rewritten');
