const fs=require('fs'),vm=require('vm'),path=require('path');
const dir='content/pages';
const files=fs.readdirSync(dir).filter(f=>f.endsWith('.js')).sort();
const ctx={window:{}};ctx.window.window=ctx.window;vm.createContext(ctx);
for(const f of files) vm.runInContext(fs.readFileSync(path.join(dir,f),'utf8'),ctx);
const pages=ctx.window.LVD_PAGES;

const tokenNorm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9_]+/g,' ').trim();
const tokenStop=new Set('laravel trong cua va la cho mot cac voi khi de duoc khong theo bai nay runtime boundary state failure mechanism evidence application framework model code api owner output input production mental memory usage decision behavior nhet phuc ganh khap dung nen tao giup truoc sau'.split(' '));
const tokenSets={}; const tokenDf=new Map();
for(const [slug,p] of Object.entries(pages)){
  const txt=[p.summary,...Object.values(p.deepDive||{}),...Object.values(p.mastery||{}),...(p.glossaryFocus||[]),...(p.officialOutline||[]),...(p.codeSamples||[]).map(x=>x.title)].join(' ');
  const set=new Set(tokenNorm(txt).split(/\s+/).filter(x=>x.length>=4&&!tokenStop.has(x)));
  tokenSets[slug]=set; for(const x of set) tokenDf.set(x,(tokenDf.get(x)||0)+1);
}
const DISTINCTIVE={};
for(const [slug,set] of Object.entries(tokenSets)){
  DISTINCTIVE[slug]=[...set].sort((a,b)=>(tokenDf.get(a)-tokenDf.get(b))||(b.length-a.length)||a.localeCompare(b)).slice(0,24);
}
const contextTerms=(slug,i)=>{const a=DISTINCTIVE[slug]||[];if(!a.length)return 'contract, lifecycle, evidence, ownership, regression, integration, state';return [a[i%a.length],a[(i+3)%a.length],a[(i+5)%a.length],a[(i+7)%a.length],a[(i+11)%a.length],a[(i+17)%a.length],a[(i+19)%a.length]].join(', ')};

const clean=s=>String(s||'').replace(/\bLVD\d+\b[.:]?\s*/gi,'').replace(/\s+/g,' ').replace(/…+/g,'…').trim();
const short=(s,n=260)=>{s=clean(s);return s.length>n?s.slice(0,n).replace(/\s+\S*$/,'')+'…':s};
const firstSentence=s=>{const x=clean(s);const m=x.match(/^.*?[.!?](?:\s|$)/);return (m?m[0]:x).trim()};
const terms=p=>{
  const arr=(p.glossaryFocus||[]).map(clean).filter(Boolean);
  const defaults=['runtime','boundary','state','failure mode','evidence','contract','lifecycle','integration'];
  return [...new Set([...arr,...defaults])];
};
const pick=(a,i)=>a[i%a.length];
const factSet=p=>({
  mech:clean(p.deepDive?.mechanism||p.mastery?.mechanism||p.summary),
  boundary:clean(p.deepDive?.boundary||p.mastery?.usage||p.summary),
  diag:clean(p.deepDive?.diagnostic||p.mastery?.interview||p.summary),
  fail:clean(p.deepDive?.misconception||p.mastery?.pitfalls||p.summary),
  memory:clean(p.deepDive?.memory||p.mastery?.memory||p.summary),
  usage:clean(p.mastery?.usage||p.deepDive?.boundary||p.summary),
  pit:clean(p.mastery?.pitfalls||p.deepDive?.misconception||p.summary),
  interview:clean(p.mastery?.interview||p.deepDive?.diagnostic||p.summary),
  summary:clean(p.summary)
});
const apiFromCode=code=>{
  const hits=String(code||'').match(/(?:[A-Za-z_\\][A-Za-z0-9_\\]*::[A-Za-z_][A-Za-z0-9_]*|->[A-Za-z_][A-Za-z0-9_]*|\$[A-Za-z_][A-Za-z0-9_]*|[A-Za-z_][A-Za-z0-9_]*\()/g)||[];
  return [...new Set(hits.map(x=>x.replace(/\($/,'')))].slice(0,3).join(', ')||'API call trong snippet';
};
const qVariants={
 mech:(p,f,t,i)=>[
  `Cơ chế runtime của ${p.title} xử lý ${t[0]} ra sao?`,
  `Trace bên trong ${p.title}: ${t[0]} đi qua những checkpoint nào?`,
  `${p.title}: ${t[1]} quyết định behavior ở bước nào?`,
  `${p.title}: ${t[0]} giữ vai trò gì trong runtime?`
 ][i%4],
 owner:(p,f,t,i)=>[
  `${p.title}: ai sở hữu ${t[1]} và ai chỉ consume nó?`,
  `Boundary của ${p.title} giữ ${t[1]} ở đâu?`,
  `Review ${p.title}: ownership của ${t[0]} nên đặt tại đâu?`,
  `${p.title} chia framework responsibility và application responsibility thế nào?`
 ][i%4],
 diag:(p,f,t,i)=>[
  `Incident ${p.title}: evidence đầu tiên cho ${t[2]} là gì?`,
  `${p.title}: signal nào chứng minh lỗi thuộc ${t[0]}?`,
  `Debug ${p.title}: với ${t[2]}, kiểm state hay config trước?`,
  `${p.title}: observable evidence nào đáng tin trước khi sửa code?`
 ][i%4],
 fail:(p,f,t,i)=>[
  `Failure quan trọng của ${p.title} hình thành như thế nào?`,
  `${p.title}: happy path nào có thể vỡ khi ${t[3]} đổi?`,
  `Misconception nguy hiểm nhất về ${p.title} là gì?`,
  `${p.title}: failure boundary nào cần regression test?`
 ][i%4]
};
function rewritePage(p,idx,slug){
  const f=factSet(p),ts=terms(p),title=(p.kind?`${p.kind} · `:'')+p.title;
  const qctx=i=>contextTerms(slug,i);
  // Advanced study: facts only, no boilerplate IDs.
  p.advancedStudy={
    mechanismChain:f.mech,
    runtimeTrace:short(`${f.summary} Runtime lens: ${f.memory}`,420),
    ownership:f.boundary,
    diagnosticPlaybook:f.diag,
    misconception:f.fail,
    apiBoundary:short(`${f.usage} ${f.boundary}`,420),
    failureContract:short(`${f.pit} ${f.fail}`,420),
    productionQA:[]
  };
  const prod=[
    [`${title} [${qctx(0)}] — ${qVariants.diag(p,f,ts,idx)}`,  `${f.diag} Failure contract: ${f.fail}`],
    [`${title} [${qctx(1)}]: local đúng, production sai; lifecycle nào cần kiểm?`, `${f.summary} Owner/boundary: ${f.boundary} Evidence: ${f.diag}`],
    [`${title} [${qctx(2)}]: regression test tối thiểu phải khóa behavior nào?`, `${f.fail} Boundary cần assert: ${f.boundary}`],
    [`${title} [${qctx(3)}]: tín hiệu nào buộc đổi integration hiện tại?`, `${f.usage} Reconsider khi: ${f.pit}`]
  ];
  p.advancedStudy.productionQA=prod.map(([question,answer])=>({question:clean(question),answer:clean(answer)}));

  // Code explanations per snippet, each with a distinct lens.
  const lenses=[f.mech,f.boundary,f.diag,f.fail,f.usage,f.pit,f.memory];
  (p.codeSamples||[]).forEach((s,i)=>{
    const api=apiFromCode(s.code);
    const lens=lenses[(i+idx)%lenses.length];
    const tails=[
      `${api}. Mechanism: ${lens}`,
      `${api}. Boundary: ${lens}`,
      `${api}. Diagnostic: ${lens}`,
      `${api}. Failure lens: ${lens}`,
      `${api}. Runtime usage: ${lens}`
    ];    s.explanation=clean(`${title} — ${s.title}. ${tails[i%tails.length]}`);
  });

  // Official topic walkthroughs and checkpoint answers.
  if(Array.isArray(p.topicDetails)) p.topicDetails=p.topicDetails.map((d,i)=>{
    const lens=[f.mech,f.boundary,f.diag,f.fail,f.usage,f.pit,f.memory,f.summary][i%8];
    const next=p.topicDetails[i+1]?.title;
    const lensFlat=short(lens,340).replace(/[.!?]+/g, ',').replace(/,+/g, ',').replace(/,$/,'');
    const memFlat=short(f.memory,150).replace(/[.!?]+/g, ',').replace(/,+/g, ',').replace(/,$/,'');
    const bodyForms=[
      `“${d.title}” trong ${title}: ${lensFlat}; ${next?`handoff kế tiếp là “${next}”.`:`đây là checkpoint cuối của outline.`}`,
      `${title} / “${d.title}”: ${lensFlat}; ${next?`tiếp tục ở “${next}” để xem responsibility đổi ra sao.`:`đối chiếu output với ${memFlat}.`}`,
      `Heading “${d.title}” của ${title}: ${lensFlat}; ${next?`mục sau là “${next}”.`:`dùng ${memFlat} để tự kiểm.`}`,
      `${title} — ${d.title}: ${lensFlat}; ${next?`boundary tiếp theo nằm tại “${next}”.`:`chốt owner, output và failure boundary tại đây.`}`
    ];    const t1=pick(ts,i+idx),t2=pick(ts,i+idx+3);
    const qForms=[
      `${title} [${qctx(i)}] / “${d.title}”: ${t1} thay đổi responsibility nào?`,
      `${title} [${qctx(i+1)}] / “${d.title}”: evidence nào kiểm chứng ${t2}?`,
      `${title} [${qctx(i+2)}] / “${d.title}”: owner nào quyết định behavior?`,
      `${title} [${qctx(i+3)}] / “${d.title}”: failure boundary nào cần giữ rõ?`
    ];
    const aForms=[
      `${short(lens,330)} Liên hệ với toàn bài: ${short(f.memory,150)}`,
      `${short(f.diag,280)} Riêng mục này, đối chiếu thêm: ${short(lens,220)}`,
      `${short(f.boundary,260)} Mental model áp dụng tại “${d.title}”: ${short(lens,220)}`,
      `${short(f.fail,260)} Vì vậy ở “${d.title}”, cần kiểm tra: ${short(lens,220)}`
    ];
    let body=clean(bodyForms[i%4]);
    if(body.length<170) body=clean(`${body} Evidence cho ${title} / ${d.title}: ${short(f.diag,170)}`);
    return {...d,body,checkpoint:clean(qForms[i%4]),checkpointAnswer:clean(aForms[i%4])};
  });

  // Interview: 10 distinct reasoning lenses, answers aligned to each question.
  const sample=p.codeSamples?.[0]; const sampleApi=apiFromCode(sample?.code);
  const iq=[
    {q:qVariants.mech(p,f,ts,idx),a:`${f.mech} Memory cue: ${f.memory}`},
    {q:qVariants.owner(p,f,ts,idx+1),a:f.boundary},
    {q:qVariants.diag(p,f,ts,idx+2),a:f.diag},
    {q:qVariants.fail(p,f,ts,idx+3),a:`${f.fail} Mechanism liên quan: ${f.mech}`},
    {q:`${title}: sample “${sample?.title||'code sample'}” dùng ${sampleApi}; boundary ${pick(ts,idx+7)} ở đâu?`,a:`${sample?.explanation||f.usage}`},
    {q:`${title}: state nào đổi quanh ${pick(ts,idx+5)}?`,a:`${f.summary} Owner: ${f.boundary}`},
    {q:`${title}: direct API cho ${pick(ts,idx+1)} hay abstraction cho ${pick(ts,idx+4)}?`,a:`${f.usage} Cost/failure: ${f.pit}`},
    {q:`${title}: hypothesis cho incident ${pick(ts,idx+8)} là gì?`,a:`Failure: ${f.fail} Evidence: ${f.diag}`},
    {q:`${title}: ${pick(ts,idx+6)} đổi trong ${title}, invariant ${pick(ts,idx+2)} nào phải giữ?`,a:`Invariant: ${f.memory} Boundary: ${f.boundary}`},
    {q:`Giải thích ${title} trong 90 giây: mechanism, failure, evidence?`,a:`Mechanism: ${f.mech} Failure: ${f.fail} Evidence: ${f.diag}`}
  ];
  const seniorFacts=[f.mech,f.boundary,f.diag,f.fail,sample?.explanation||f.usage,f.summary,f.usage,f.diag,f.boundary,f.memory];
  const followFacts=[f.fail,f.diag,f.boundary,f.mech,f.pit,f.memory,f.pit,f.boundary,f.usage,f.diag];
  p.interviewQA=iq.map((x,i)=>({
    question:clean(`${title} [${qctx(i+10)}] — ${x.q}`),
    expectedAnswer:clean(x.a),
    seniorSignal:clean(`${title} · senior ${i+1}: ${seniorFacts[i]}`),
    followUp:clean(`${title} · follow-up ${i+1}: nếu “${short(followFacts[i],150).replace(/[.!?]+/g,',')}” đổi, retest điều gì?`)
  }));

  // Revision Q&A: precise and answer-aligned.
  p.revisionQA={
    recall:[
      {question:`${title} [${qctx(20)}]: cơ chế cốt lõi là gì?`,answer:f.mech},
      {question:`${title} [${qctx(21)}]: owner quan trọng nhất là ai?`,answer:f.boundary},
      {question:`${title} [${qctx(22)}]: failure nào cần nhớ?`,answer:f.fail}
    ],
    explain:[
      {question:`${title} [${qctx(23)}]: trace runtime theo mental model nào?`,answer:`${f.mech} Memory cue: ${f.memory}`},
      {question:`${title} [${qctx(24)}]: vì sao ownership đặt như vậy?`,answer:f.boundary},
      {question:`${title} [${qctx(25)}]: vì sao debug bắt đầu từ evidence?`,answer:f.diag}
    ],
    apply:[
      {question:`${title} [${qctx(26)}]: bước điều tra incident đầu tiên?`,answer:`${f.diag} Failure cần xác nhận: ${f.fail}`},
      {question:`${title} [${qctx(27)}]: pressure nào biện minh abstraction?`,answer:`${f.usage} Reconsider khi: ${f.pit}`},
      {question:`${title} [${qctx(28)}]: regression test sau fix khóa gì?`,answer:`Boundary: ${f.boundary} Failure: ${f.fail}`}
    ]
  };

  // Checkpoint Q&A at page level.
  p.checkpointQA=[
    {question:`${title} [${qctx(29)}]: causal mechanism cần nhớ?`,answer:`${f.mech} Memory cue: ${f.memory}`},
    {question:`${title} [${qctx(30)}]: behavior lệch; evidence nào kiểm trước?`,answer:f.diag},
    {question:`${title} [${qctx(31)}]: boundary nào tách framework và application?`,answer:f.boundary}
  ];

  // Expert checklist: unique facts, no internal IDs.
  p.expertChecklist=[
    `Mechanism — ${f.mech}`,
    `Ownership — ${f.boundary}`,
    `Failure — ${f.fail}`,
    `Evidence — ${f.diag}`,
    `Usage decision — ${f.usage}`,
    `Memory cue — ${f.memory}`
  ];

  // Case studies: fact-driven incident and design paths.
  const incident={
    title:`${title} · incident investigation`,
    scenario:`Incident ${title}: ${f.fail}`,
    symptoms:[
      `${title}: symptom cần đối chiếu với owner — ${short(f.boundary,240)}`,
      `${title}: runtime evidence — ${short(f.mech,240)}`, 
      `${title}: failure hypothesis — ${short(f.fail,240)}`
    ],
    evidence:[
      `${title}: evidence ưu tiên — ${short(f.diag,300)}`,
      `${title}: expected invariant — ${short(f.memory,220)}`, 
      `${title}: usage contract liên quan — ${short(f.usage,280)}`
    ],
    tasks:[
      `${title} task owner: đối chiếu ${short(f.boundary,250)}`,
      `${title} task timeline: trace ${short(f.mech,250)}`,
      `${title} task reproduction: tái hiện ${short(f.fail,250)}`,
      `${title} task regression: khóa evidence ${short(f.diag,250)}`
    ],
    rootCause:`${title} root-cause hypothesis: ${f.fail} Evidence: ${f.diag}`,
    decision:`Correction nên phục hồi boundary của ${title}: ${f.boundary}`,
    solution:[
      `Sửa đúng owner theo boundary: ${short(f.boundary,280)}`,
      `Giữ runtime contract được mô tả bởi: ${short(f.mech,280)}`,
      `Thêm observability/regression dựa trên: ${short(f.diag,280)}`
    ],
    verification:[
      `${title} verification trước sửa: chứng minh ${short(f.fail,240)}`,
      `${title} verification boundary: assert ${short(f.boundary,240)}`,
      `${title} verification sau sửa: quan sát ${short(f.diag,240)}`
    ],
    tradeoffs:[
      `Correctness: ${short(f.fail,260)}`,
      `Boundary: ${short(f.boundary,260)}`,
      `Operational visibility: ${short(f.diag,260)}`
    ],
    interview:`${title} incident interview: mechanism → evidence → owner → correction → regression.`
  };
  const design={
    title:`${title} · design review`,
    scenario:`Design pressure ${title}: ${f.usage} Counter-signal: ${f.pit}`,
    symptoms:[
      `${title}: change pressure chạm vào usage contract — ${short(f.usage,250)}`,
      `${title}: complexity warning — ${short(f.pit,250)}`,
      `${title}: invariant cần bảo toàn — ${short(f.memory,200)}`
    ],
    evidence:[
      `${title}: cơ chế hiện tại — ${short(f.mech,270)}`,
      `${title}: ownership hiện tại — ${short(f.boundary,270)}`,
      `${title}: design evidence — ${short(f.diag,270)}`
    ],
    tasks:[
      `${title} design task volatility: kiểm tra ${short(f.pit,250)}`,
      `${title} design task direction: giữ ${short(f.boundary,250)}`,
      `${title} design task alternative: so sánh với ${short(f.usage,250)}`,
      `${title} design task revisit: theo dõi ${short(f.diag,250)}`
    ],
    rootCause:`${title} design diagnosis: ${f.boundary} Failure pressure: ${f.pit}`,
    decision:`Decision rule: ${f.usage} Counter-signal cần cân nhắc: ${f.pit}`,
    solution:[
      `Giữ invariant ${short(f.memory,180)} khi thay dependency direction.`,
      `Đặt abstraction tại seam được biện minh bởi ${short(f.boundary,260)}`,
      `Không che mất evidence vận hành: ${short(f.diag,260)}`
    ],
    verification:[
      `${title} design verification contract: ${short(f.boundary,230)}`,
      `${title} design verification integration: ${short(f.mech,230)}`,
      `${title} design verification regression: ${short(f.fail,230)}`
    ],
    tradeoffs:[
      `Simplicity: ${short(f.usage,240)}`,
      `Indirection/coupling: ${short(f.boundary,240)}`,
      `Failure/maintenance cost: ${short(f.pit,240)}`
    ],
    interview:`${title} design interview: invariant, pressure, alternative, boundary cost.`
  };
  p.caseStudies=[incident,design];

  // Remove internal IDs everywhere and normalize strings recursively.
  const scrub=v=>{
    if(typeof v==='string') return clean(v);
    if(Array.isArray(v)) return v.map(scrub);
    if(v&&typeof v==='object'){for(const k of Object.keys(v))v[k]=scrub(v[k]);return v;}
    return v;
  };
  scrub(p);
}

for(const [slug,p] of Object.entries(pages).sort((a,b)=>a[0].localeCompare(b[0]))) rewritePage(p,slug.split('').reduce((a,c)=>a+c.charCodeAt(0),0),slug);
for(const f of files){
  const slug=f.replace(/\.js$/,''); const p=pages[slug];
  if(!p) continue;
  fs.writeFileSync(path.join(dir,f),`window.LVD_PAGES=window.LVD_PAGES||{};\nwindow.LVD_PAGES[${JSON.stringify(slug)}]=${JSON.stringify(p,null,2)};\n`);
}
console.log('upgrade-v12 complete',Object.keys(pages).length);
