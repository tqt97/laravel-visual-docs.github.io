const fs=require('fs');const {pages}=require('./load-docs')();const entries=Object.entries(pages);let errors=[];
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const stop=new Set('laravel trong cua va la cho mot cac voi khi de duoc khong theo bai nay gi the nao tai sao dau tien sau giu nao'.split(' '));
const toks=s=>new Set(norm(s).split(/\s+/).filter(x=>x.length>3&&!stop.has(x)));
const jac=(a,b)=>{let i=0;for(const x of a)if(b.has(x))i++;return i/(a.size+b.size-i||1)};
let questions=[],answers=[];
function addQA(slug,p,q,a,path){if(!q||!a){errors.push(`${slug}:${path} missing question/answer`);return;}if(/\bLVD\d+\b/i.test(q+' '+a))errors.push(`${slug}:${path} internal LVD id leaked`);questions.push({slug,path,s:q,t:toks(q)});answers.push({slug,path,s:a,t:toks(a)});const sig=toks([p.summary,...Object.values(p.deepDive||{}),...Object.values(p.mastery||{})].join(' '));let ov=0;for(const x of toks(a))if(sig.has(x))ov++;if(ov<2)errors.push(`${slug}:${path} answer weakly aligned to page facts (${ov})`)}
for(const [slug,p] of entries){
 if(/\bLVD\d+\b/i.test(JSON.stringify(p)))errors.push(`${slug}: internal LVD id remains`);
 (p.interviewQA||[]).forEach((x,i)=>{addQA(slug,p,x.question,x.expectedAnswer,`interview.${i}`);if(!x.seniorSignal||!x.followUp)errors.push(`${slug}: interview.${i} missing senior/follow-up`)});
 (p.advancedStudy?.productionQA||[]).forEach((x,i)=>addQA(slug,p,x.question,x.answer,`production.${i}`));
 for(const g of ['recall','explain','apply'])(p.revisionQA?.[g]||[]).forEach((x,i)=>addQA(slug,p,x.question,x.answer,`${g}.${i}`));
 (p.checkpointQA||[]).forEach((x,i)=>addQA(slug,p,x.question,x.answer,`checkpoint.${i}`));
 (p.topicDetails||[]).forEach((x,i)=>addQA(slug,p,x.checkpoint,x.checkpointAnswer,`topic.${i}`));
}
function maxPair(arr,threshold,label){let max={score:0};const exact=new Map();for(const x of arr){const n=norm(x.s);if(!exact.has(n))exact.set(n,[]);exact.get(n).push(x)}for(const [n,a] of exact)if(new Set(a.map(x=>x.slug)).size>1)errors.push(`${label} exact duplicate: ${a.slice(0,3).map(x=>x.slug+':'+x.path).join(' <> ')}`);for(let i=0;i<arr.length;i++)for(let j=i+1;j<arr.length;j++){if(arr[i].slug===arr[j].slug)continue;const s=jac(arr[i].t,arr[j].t);if(s>max.score)max={score:s,a:arr[i],b:arr[j]};if(s>=threshold)errors.push(`${label} semantic ${s.toFixed(3)}: ${arr[i].slug}:${arr[i].path} <> ${arr[j].slug}:${arr[j].path}`)}return max}
const qmax=maxPair(questions,0.46,'question');const amax=maxPair(answers,0.40,'answer');
const renderer=fs.readFileSync('assets/js/render.js','utf8');if(/<details[^>]+open/.test(renderer))errors.push('answer details must be collapsed by default');for(const fn of ['qaDetails','checkpointBlock','interviewBlock','caseStudyBlock'])if(!renderer.includes(`function ${fn}`))errors.push(`renderer missing ${fn}`);
console.log(`v12 pages=${entries.length}; questions=${questions.length}; answers=${answers.length}; qMax=${qmax.score.toFixed(3)} ${qmax.a?.slug||''}<>${qmax.b?.slug||''}; aMax=${amax.score.toFixed(3)} ${amax.a?.slug||''}<>${amax.b?.slug||''}`);
if(errors.length){console.error(errors.slice(0,120).join('\n'));console.error(`FAIL ${errors.length}`);process.exit(1)}console.log('PASS review-v12');
