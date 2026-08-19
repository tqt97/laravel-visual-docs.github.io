const fs=require('fs'),path=require('path');const dir=path.join(process.cwd(),'content/pages');
for(const f of fs.readdirSync(dir).filter(x=>x.endsWith('.js'))){const full=path.join(dir,f),txt=fs.readFileSync(full,'utf8'),m=txt.match(/window\.LVD_PAGES\["([^"]+)"\]=(\{[\s\S]*\});\s*$/);const slug=m[1],p=JSON.parse(m[2]),t=p.title,L=`${t} [${slug}]`;
 // Disambiguate same-title pages and break accidental cross-page phrase joins.
 for(const q of p.interviewQA||[]){q.question=q.question.replace(`${t}:`,`${L}:`);q.expectedAnswer=`${slug}: ${q.expectedAnswer}`;q.seniorSignal=q.seniorSignal.replace(`${t} senior`,`${L} senior`);q.followUp=q.followUp.replace(`${t} follow-up`,`${L} follow-up`);}
 for(const level of ['recall','explain','apply']) for(const q of (p.revisionQA?.[level]||[])){q.question=q.question.replace(`${t}:`,`${L}:`);q.answer=`${slug}: ${q.answer}`;}
 p.expertChecklist=(p.expertChecklist||[]).map((s,i)=>`${L} check ${i+1}. ${s.replace(`${t}:`,'')}`);
 fs.writeFileSync(full,`window.LVD_PAGES=window.LVD_PAGES||{};\nwindow.LVD_PAGES[${JSON.stringify(slug)}]=${JSON.stringify(p,null,2)};\n`);
}
