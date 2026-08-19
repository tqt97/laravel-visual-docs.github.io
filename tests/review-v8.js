const fs=require('fs'),vm=require('vm'),path=require('path');
const root=path.resolve(__dirname,'..');global.window=global;
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
vm.runInThisContext(read('content/manifest.js'));vm.runInThisContext(read('content/glossary.js'));
for(const f of fs.readdirSync(path.join(root,'content/pages')).filter(x=>x.endsWith('.js'))) vm.runInThisContext(read('content/pages/'+f));
const officialKinds=new Set(['Architecture Concepts','The Basics','Digging Deeper','Security','Database','Eloquent ORM','AI','Testing']);
const ids=LVD_SECTIONS.filter(s=>officialKinds.has(s.title)).flatMap(s=>s.items);
const fail=[];
const words=x=>(JSON.stringify(x||'').match(/[\p{L}\p{N}_-]+/gu)||[]).length;
const tok=s=>new Set((s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').match(/[a-z0-9\p{L}]+/gu)||[].filter(x=>x.length>3));
const jac=(a,b)=>{a=tok(a);b=tok(b);let i=0;for(const x of a)if(b.has(x))i++;return i/(a.size+b.size-i||1)};
for(const id of ids){
  const p=LVD_PAGES[id]; if(!p){fail.push(id+': missing');continue}
  if(words(p)<2700) fail.push(id+': depth <2700 words');
  if(!p.deepDive||(p.deepDive.mechanism||'').length<75||(p.deepDive.boundary||'').length<65||(p.deepDive.diagnostic||'').length<70||(p.deepDive.misconception||'').length<55||(p.deepDive.memory||'').length<18) fail.push(id+': deepDive incomplete');
  if((p.glossaryFocus||[]).length<18) fail.push(id+': glossaryFocus <18');
  if((p.interviewQuestions||[]).length<10) fail.push(id+': interview <10');
  if((p.caseStudies||[]).length<2) fail.push(id+': cases <2');
  if((p.visuals||[]).length<3) fail.push(id+': visuals <3');
  if((p.codeSamples||[]).length<1) fail.push(id+': code <1');
  if((p.officialOutline||[]).length!==(p.topicDetails||[]).length) fail.push(id+': outline/topic mismatch');
  for(const t of p.glossaryFocus||[]) if(!LVD_GLOSSARY[t]) fail.push(id+': undefined glossary '+t);
  if(!p.sources?.[0]?.startsWith('https://laravel.com/docs/13.x/')) fail.push(id+': non official source');
  const cases=p.caseStudies||[]; for(const [i,c] of cases.entries()){
    if((c.symptoms||[]).length<2||(c.evidence||[]).length<2||(c.tasks||[]).length<2||(c.solution||[]).length<2||(c.tradeoffs||[]).length<1) fail.push(`${id}: case ${i+1} shallow`);
  }
}
const deep=[];for(const id of ids){const p=LVD_PAGES[id];for(const [k,v] of Object.entries(p.deepDive||{}))deep.push([id,k,v])}
let max=[0,''];for(let i=0;i<deep.length;i++)for(let j=i+1;j<deep.length;j++){if(deep[i][1]!==deep[j][1])continue;const s=jac(deep[i][2],deep[j][2]);if(s>max[0])max=[s,`${deep[i][0]}/${deep[i][1]} <> ${deep[j][0]}/${deep[j][1]}`];if(s>=.72)fail.push(`deepDive similarity ${s.toFixed(2)} ${deep[i][0]}/${deep[j][0]} ${deep[i][1]}`)}
const deepSections=[];for(const id of ids){for(const [title,body] of LVD_PAGES[id].sections||[])deepSections.push([id,title,body])}
let sectionMax=[0,''];for(let i=0;i<deepSections.length;i++)for(let j=i+1;j<deepSections.length;j++){if(deepSections[i][1]!==deepSections[j][1])continue;const score=jac(deepSections[i][2],deepSections[j][2]);if(score>sectionMax[0])sectionMax=[score,`${deepSections[i][0]}/${deepSections[i][1]} <> ${deepSections[j][0]}/${deepSections[j][1]}`];if(score>=.68)fail.push(`deep section similarity ${score.toFixed(2)} ${deepSections[i][0]}/${deepSections[j][0]} ${deepSections[i][1]}`)}
for(const id of ids){const p=LVD_PAGES[id];const texts=[p.summary,...(p.sections||[]).map(x=>x[1]),...(p.topicDetails||[]).map(x=>x.body),...Object.values(p.deepDive||{})];for(const text of texts)for(const sentence of String(text).split(/[.!?]\s+/)){if(words(sentence)>55)fail.push(`${id}: sentence >55 words`)}}
if(Object.keys(LVD_GLOSSARY).length<390)fail.push('global glossary <390');
const layout=read('assets/css/layout.css'),nav=read('assets/css/navigation.css'),visual=read('assets/css/visual.css'),article=read('assets/css/article.css'),navjs=read('assets/js/navigation.js'),render=read('assets/js/render.js');
if(/820px|max-width:\s*1320px/.test(layout+article+visual))fail.push('legacy content max-width remains');
if(!layout.includes('max-width: none')||!layout.includes('.content > article'))fail.push('full-width content contract missing');
if(/has-active[^\{]*>[^\{]*::after|content:\s*["']•/.test(nav))fail.push('active green group dot remains');
if(/[⌄⌃]/.test(navjs))fail.push('unicode caret remains');
if(!navjs.includes('<svg viewBox="0 0 24 24"'))fail.push('SVG caret missing');
if(!/\.toc\s*\{[\s\S]*?background:\s*var\(--bg\)/.test(layout))fail.push('opaque TOC background missing');
if(!/\.toc-head\s*\{[\s\S]*?position:\s*sticky[\s\S]*?top:\s*0/.test(nav))fail.push('sticky TOC head missing');
if(!render.includes('deepDiveBlock'))fail.push('deep dive renderer missing');
if(!article.includes('.deep-dive-grid'))fail.push('deep dive CSS missing');

function topSelectors(css){
  const sels=[];let depth=0,start=0;for(let i=0;i<css.length;i++){
    if(css[i]==='{'){if(depth===0){const head=css.slice(start,i).trim();if(head&&!head.startsWith('@'))sels.push(head.replace(/\s+/g,' '))}depth++;start=i+1}
    else if(css[i]==='}'){depth=Math.max(0,depth-1);if(depth===0)start=i+1}
  }return sels.filter(Boolean)
}
for(const f of ['assets/css/layout.css','assets/css/navigation.css','assets/css/visual.css','assets/css/article.css']){
  const sels=topSelectors(read(f));const seen=new Set();for(const s of sels){if(seen.has(s))fail.push(`${f}: duplicate top-level selector ${s}`);seen.add(s)}
}
if(fail.length){console.error('V8 FAIL\n'+[...new Set(fail)].join('\n'));process.exit(1)}
console.log(`V8 PASS: ${ids.length} official pages; ${Object.keys(LVD_GLOSSARY).length} glossary terms; full-width/sticky TOC/SVG caret/CSS integrity pass; max deepDive similarity=${max[0].toFixed(2)}; max deep-section similarity=${sectionMax[0].toFixed(2)} (${sectionMax[1]}).`);
