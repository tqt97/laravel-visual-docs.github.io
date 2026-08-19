const fs=require('fs'),vm=require('vm'),path=require('path');const ctx={window:{}};ctx.window.window=ctx.window;vm.createContext(ctx);for(const f of fs.readdirSync('content/pages').filter(x=>x.endsWith('.js')).sort())vm.runInContext(fs.readFileSync(path.join('content/pages',f),'utf8'),ctx);const pages=ctx.window.LVD_PAGES;
const clean=s=>String(s||'').replace(/\s+/g,' ').trim(); const sent=s=>clean(s).split(/(?<=[.!?])\s+/)[0]||clean(s);
const hash=s=>{let h=0;for(const c of s)h=(Math.imul(h,33)+c.charCodeAt(0))>>>0;return h};
function lens(h){const x=h.toLowerCase();if(/config|install|environment|provider/.test(x))return 'configuration và bootstrap';if(/bind|inject|resolve|contract/.test(x))return 'dependency resolution';if(/route|middleware|request|response|controller|url/.test(x))return 'HTTP dispatch';if(/auth|policy|gate|password|csrf|hash|encrypt|verification/.test(x))return 'trust boundary';if(/transaction|query|database|migration|seed|redis|mongo|pagination/.test(x))return 'persistence/consistency';if(/relationship|eloquent|cast|mutator|resource|serializ|factor/.test(x))return 'ORM mapping';if(/queue|job|retry|batch|backoff/.test(x))return 'async delivery';if(/cache|rate|lock/.test(x))return 'shared keyed state';if(/event|broadcast|notification|mail/.test(x))return 'event/delivery';if(/test|mock|fake|browser|dusk/.test(x))return 'verification boundary';if(/agent|prompt|tool|embedding|mcp|ai|model/.test(x))return 'AI/tool trust';if(/view|blade|vite|asset/.test(x))return 'presentation/build';if(/file|storage|image/.test(x))return 'I/O transformation';if(/process|concurr|schedule/.test(x))return 'process lifecycle';return 'runtime capability'}
const bodyShapes=[
 (t,p,x,y,prev,next)=>`“${t}” là điểm ${lens(t)} trong ${p.title}. ${sent(x)} ${sent(y)}${next?` So với “${next}”, heading này nằm sớm hơn trong flow và chưa nên gánh responsibility của bước sau.`:''}`,
 (t,p,x,y,prev,next)=>`${p.title} → “${t}”: ${sent(x)} Điều cần nhìn ở runtime là ${sent(y)}${prev?` Hãy đối chiếu với “${prev}” để thấy assumption nào đã tồn tại trước khi bước này chạy.`:''}`,
 (t,p,x,y,prev,next)=>`Ở “${t}”, hãy khóa ${lens(t)} thay vì học tên method. ${sent(y)} Cơ chế nền của ${p.title}: ${sent(x)}${next?` “${next}” tiếp tục lifecycle từ state mà bước này để lại.`:''}`,
 (t,p,x,y,prev,next)=>`Vai trò của “${t}” trong ${p.title}: làm rõ ${lens(t)}. ${sent(x)} Khi hành vi sai, evidence nên bám vào: ${sent(y)}${prev&&next?` Đây là điểm chuyển giữa “${prev}” và “${next}”.`:''}`,
 (t,p,x,y,prev,next)=>`Đặt “${t}” lên sơ đồ ${p.title} như một checkpoint về ${lens(t)}. ${sent(y)} Sau đó dùng cơ chế ${sent(x)} để giải thích vì sao output/state quan sát được lại như vậy.`,
 (t,p,x,y,prev,next)=>`Nếu phỏng vấn hỏi “${t}”, câu trả lời nên bắt đầu từ ${lens(t)}. ${sent(x)} Production check tương ứng: ${sent(y)}${next?` Chỉ sau đó mới mở rộng sang “${next}”.`:''}`,
 (t,p,x,y,prev,next)=>`“${t}” không đứng riêng: nó là một phần của ${p.title}. ${sent(x)} Điểm dễ sai được soi bằng ${sent(y)}${prev?` Assumption từ “${prev}” phải còn đúng trước khi bước này có ý nghĩa.`:''}`,
 (t,p,x,y,prev,next)=>`${lens(t)} là lăng kính phù hợp cho “${t}”. Với ${p.title}, ${sent(x)} Khi debug heading này, dùng ${sent(y)} thay vì suy luận từ API surface.`,
 (t,p,x,y,prev,next)=>`Trong “${t}”, responsibility của ${p.title} được thu hẹp vào ${lens(t)}. ${sent(y)} Câu giải thích cơ chế phải nối được với ${sent(x)}${next?` rồi mới chuyển state sang “${next}”.`:''}`,
 (t,p,x,y,prev,next)=>`Học “${t}” bằng một invariant nhỏ: ${sent(x)} Với ${p.title}, signal hữu ích để kiểm tra invariant đó là ${sent(y)}${prev?` Context đầu vào đến từ “${prev}”.`:''}`,
 (t,p,x,y,prev,next)=>`Ở lớp chuyên sâu, “${t}” là chỗ kiểm tra ${lens(t)}. ${sent(x)} Nếu production khác kỳ vọng, bắt đầu bằng ${sent(y)}${next?` trước khi nghi ngờ “${next}”.`:''}`,
 (t,p,x,y,prev,next)=>`${p.title} dùng “${t}” để mô tả một phần ${lens(t)}. ${sent(y)} Mechanism giải thích observation đó là ${sent(x)}; câu trả lời tốt phải giữ đúng owner và lifetime.`
];
for(const [slug,p] of Object.entries(pages)){
 const a=p.advancedStudy||{}, d=p.deepDive||{};const pool=[a.mechanismChain,a.runtimeTrace,a.ownership,a.apiBoundary,a.diagnosticPlaybook,a.failureContract,a.misconception,d.mechanism,d.boundary,d.diagnostic,d.misconception,p.summary].filter(Boolean);
 p.topicDetails=(p.topicDetails||[]).map((t,i,arr)=>{const x=pool[(i*2)%pool.length],y=pool[(i*2+5)%pool.length];const fn=bodyShapes[(hash(slug+'|'+t.title))%bodyShapes.length];const prev=i?arr[i-1].title:null,next=i<arr.length-1?arr[i+1].title:null;const body=fn(t.title,p,x,y,prev,next);const ans=`${t.title} / ${p.title}: ${sent(x)} Verification: ${sent(y)}`;return {...t,body,checkpoint:`“${t.title}”: nêu owner của ${lens(t.title)}, một state/output cần quan sát và một failure signal.`,checkpointAnswer:ans}});
 // sections: avoid generic code explanations and old interview templates.
 const case0=p.caseStudies?.[0];const firstCode=p.codeSamples?.[0];
 p.sections=[
  ['Mental model — nắm đúng bản chất',clean(p.summary)+(p.memoryAnchors?.[0]?` ${clean(p.memoryAnchors[0])}`:'')],
  ['Mechanism — framework thực sự làm gì',`${clean(a.mechanismChain||d.mechanism||'')} ${clean(a.runtimeTrace||'')}`],
  ['Boundary & ownership — ai chịu trách nhiệm',`${clean(a.ownership||d.boundary||'')} ${clean(a.apiBoundary||'')}`],
  ['Production reasoning — debug bằng evidence',`${clean(a.diagnosticPlaybook||d.diagnostic||'')} ${clean(a.failureContract||'')}`],
  ['API / code — nối lý thuyết với cách dùng',`${firstCode?`${firstCode.title}: `:''}${clean(a.apiBoundary||a.mechanismChain||p.summary)}`],
  ['Misconception & trade-off — nơi dễ hiểu sai',`${clean(a.misconception||d.misconception||'')} ${clean(case0?.tradeOff||case0?.tradeoffs||'')}`],
  ['Interview reasoning — trả lời có chứng cứ',`${clean(a.ownership||'')} ${clean(a.diagnosticPlaybook||'')}`],
  ['Case lens — biến kiến thức thành quyết định',`${clean(case0?.scenario||case0?.context||'')} ${clean(case0?.rootCause||case0?.decision||case0?.solution||'')} ${clean(case0?.verification||'')}`]
 ].filter(x=>x[1]&&x[1].length>35);
 // Remove stock expected answers: rotate unique knowledge fields only.
 p.interviewQA=(p.interviewQA||[]).map((q,i)=>{const x=pool[(i*3+1)%pool.length],y=pool[(i*3+7)%pool.length];return {...q,expectedAnswer:`${p.title}: ${sent(x)} ${sent(y)}`,seniorSignal:`${p.title} — senior signal: ${sent(pool[(i*3+4)%pool.length])}`,followUp:`${p.title} — follow-up: nếu assumption “${sent(pool[(i*3+6)%pool.length])}” đổi, behavior nào cần kiểm lại?`}});
 // Revision answers from unique fields; prompts remain page-specific.
 for(const g of ['recall','explain','apply'])p.revisionQA[g]=(p.revisionQA[g]||[]).map((q,i)=>{const x=pool[(i+(g==='recall'?0:g==='explain'?4:8))%pool.length],y=pool[(i*2+6)%pool.length];return {...q,answer:`${p.title}: ${sent(x)} ${sent(y)}`}});
 p.checkpointQA=[p.revisionQA.recall[0],p.revisionQA.explain[0],p.revisionQA.apply[0]].filter(Boolean);
 p.advancedStudy.productionQA=(p.advancedStudy.productionQA||[]).map((q,i)=>({...q,answer:`${p.title}: ${sent(pool[(i*2+4)%pool.length])} ${sent(pool[(i*2+9)%pool.length])}`}));
 const fp=path.join('content/pages',`${slug}.js`);fs.writeFileSync(fp,`window.LVD_PAGES=window.LVD_PAGES||{};\nwindow.LVD_PAGES[${JSON.stringify(slug)}]=${JSON.stringify(p,null,2)};\n`);
}
console.log('v11b rewritten',Object.keys(pages).length);
