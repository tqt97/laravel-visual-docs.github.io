const fs=require('fs'),vm=require('vm'),path=require('path');const c={window:{}};c.window.window=c.window;vm.createContext(c);for(const f of fs.readdirSync('content/pages').filter(x=>x.endsWith('.js')).sort())vm.runInContext(fs.readFileSync('content/pages/'+f,'utf8'),c);const pages=c.window.LVD_PAGES;const cl=s=>String(s||'').replace(/\s+/g,' ').trim();const s1=s=>cl(s).split(/(?<=[.!?])\s+/)[0]||cl(s);
for(const [slug,p] of Object.entries(pages)){
 const hs=(p.officialOutline||p.topicDetails?.map(x=>x.title)||[]).filter(Boolean);const h0=hs[0]||p.title,hm=hs[Math.floor(hs.length/2)]||h0,hl=hs[hs.length-1]||hm;const mem=s1(p.memoryAnchors?.[0]||p.mastery?.memory||p.summary);
 const q=p.interviewQA||[]; const rew=[
  q[0]?.question||`${p.title}: mechanism cốt lõi?`,
  `${p.title}: “${hm}” có failure signal nào?`,
  `${p.title}: ${h0} → ${hl}, owner đổi ở đâu?`,
  `${p.title}: ${hm} dưới workload lớn, assumption nào vỡ?`,
  `${p.title}: ${h0} che mechanism nào sau API?`,
  `${p.title}: với “${mem}”, framework/application chia owner ra sao?`,
  `${p.title}: “${hm}” cần evidence nào để loại hypothesis sai?`,
  `${p.title}: bỏ primitive ở “${h0}”, bạn phải tự sở hữu gì?`,
  `${p.title}: “${hl}” cần signal nào trước khi quyết định fix?`,
  `${p.title}: dùng “${mem}” để dạy junior flow ba bước nào?`
 ];
 p.interviewQA=q.map((x,i)=>({...x,question:rew[i]||x.question}));
 p.caseStudies=(p.caseStudies||[]).map((cs,i)=>({...cs,interview:`${p.title}: ${i===0?`dùng “${mem}” để nối symptom, evidence và owner`:`dùng “${mem}” để so constraint, boundary và test seam`}.`}));
 const fp=path.join('content/pages',`${slug}.js`);fs.writeFileSync(fp,`window.LVD_PAGES=window.LVD_PAGES||{};\nwindow.LVD_PAGES[${JSON.stringify(slug)}]=${JSON.stringify(p,null,2)};\n`);
}
console.log('v11i rewritten');
