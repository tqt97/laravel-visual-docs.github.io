const fs=require('fs'),vm=require('vm'),path=require('path');
const root=process.cwd();
const ctx={window:{}};ctx.window.window=ctx.window;vm.createContext(ctx);
for(const f of fs.readdirSync('content/pages').filter(x=>x.endsWith('.js')).sort()) vm.runInContext(fs.readFileSync(path.join('content/pages',f),'utf8'),ctx);
const pages=ctx.window.LVD_PAGES;
const hash=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
const clean=s=>String(s||'').replace(/\s+/g,' ').trim();
const sentence=(s,n=1)=>{const a=clean(s).split(/(?<=[.!?])\s+/).filter(Boolean);return a.slice(0,n).join(' ')};
const titleTerms=p=>[p.title,...clean(p.summary).split(/[^A-Za-zÀ-ỹ0-9_-]+/)].filter(x=>x.length>4).slice(0,12);
function pick(arr,seed){return arr[hash(seed)%arr.length]}
function lens(h){const s=h.toLowerCase();
 const rules=[
  [/introduction|overview|getting started|basic/,['mental model','vocabulary nền','entry condition']],
  [/install|configuration|config|environment|provider support/,['configuration surface','bootstrap input','runtime option']],
  [/bind|inject|resolve|container|contract|contextual|tagging/,['resolution rule','object construction','dependency boundary']],
  [/route|routing|url|middleware|request|response|controller/,['dispatch path','HTTP boundary','request/response lifecycle']],
  [/validat|form request|rule/,['input contract','validation state','rejection path']],
  [/auth|guard|policy|gate|password|hash|encrypt|csrf|verification/,['trust boundary','identity/authorization state','security failure path']],
  [/transaction|query|database|migration|seed|redis|mongo|pagination/,['persistence state','query/write boundary','consistency behavior']],
  [/eloquent|relationship|cast|mutator|resource|serializ|factor/,['model mapping','ORM state','hydration/serialization boundary']],
  [/queue|job|batch|retry|backoff|failed/,['delivery lifecycle','async state','retry/failure semantics']],
  [/cache|rate limit|lock/,['keyed state','expiration/coordination','contention boundary']],
  [/event|broadcast|notification|mail/,['producer-consumer handoff','delivery channel','observable side effect']],
  [/test|mock|fake|dusk|browser|assert/,['test boundary','observable contract','isolation strategy']],
  [/agent|prompt|tool|embedding|vector|mcp|ai|model|structured/,['model/tool boundary','untrusted model output','provider/tool lifecycle']],
  [/view|blade|vite|asset|frontend/,['presentation boundary','render/build pipeline','client-facing output']],
  [/file|storage|disk|image/,['storage/transformation boundary','I/O state','filesystem/object-store behavior']],
  [/process|concurr|schedule|task/,['process lifecycle','parallel execution','scheduler/process boundary']],
  [/collection|string|helper|localization|logging|error|context/,['utility/runtime contract','data transformation','diagnostic/context behavior']]
 ];
 for(const [r,v] of rules)if(r.test(s))return v;return ['capability contract','runtime behavior','observable outcome'];
}
const bodyTemplates=[
 (h,p,L,a,b,prev,next)=>`“${h}” nên được đọc như ${L[0]} của ${p.title}. Trong bài này, chi tiết đó chỉ có ý nghĩa khi đặt cạnh cơ chế “${sentence(a,1)}”. Điểm cần kiểm chứng ở runtime là ${sentence(b,1)}${next?` Phần kế tiếp “${next}” mở rộng cùng flow ở một boundary khác.`:''}`,
 (h,p,L,a,b,prev,next)=>`Ở “${h}”, trọng tâm không phải nhớ tên API mà là xác định ${L[1]}. ${sentence(a,1)} Khi behavior lệch kỳ vọng, đối chiếu ${L[2]} với evidence: ${sentence(b,1)}${prev?` Nó kế thừa assumption từ “${prev}”.`:''}`,
 (h,p,L,a,b,prev,next)=>`${p.title} dùng “${h}” để làm rõ ${L[0]}. Mental trace tối thiểu cần nối heading này với ${sentence(a,1)} Sau đó kiểm tra state/side effect tại boundary bằng ${sentence(b,1)}${next?` “${next}” là bước hợp lý để kiểm tra assumption kế tiếp.`:''}`,
 (h,p,L,a,b,prev,next)=>`Đọc “${h}” theo câu hỏi: ai sở hữu ${L[1]}, state nào thay đổi và output nào quan sát được? Với ${p.title}, câu trả lời phải nhất quán với ${sentence(a,1)} Khi debug, ưu tiên ${sentence(b,1)} thay vì suy ra từ tên method.${prev?` So sánh với “${prev}” để thấy responsibility đã chuyển ở đâu.`:''}`,
 (h,p,L,a,b,prev,next)=>`“${h}” là một lát cắt của ${L[2]} trong ${p.title}. Cơ chế nền là ${sentence(a,1)} Một câu trả lời có chiều sâu phải chỉ ra behavior quan sát được và cách chứng minh bằng ${sentence(b,1)}${next?` Sau đó mới chuyển sang “${next}”.`:''}`,
 (h,p,L,a,b,prev,next)=>`Tại heading “${h}”, hãy khóa ba thứ: owner của ${L[0]}, input/state đi qua nó và failure xuất hiện ở đâu. ${sentence(a,1)} Evidence phù hợp cho ${p.title} là ${sentence(b,1)}${prev?` Assumption đầu vào đến từ “${prev}”.`:''}`,
 (h,p,L,a,b,prev,next)=>`Nếu chỉ nhớ syntax của “${h}”, bạn sẽ bỏ lỡ ${L[1]}. Trong ${p.title}, mechanism liên quan được tóm bằng: ${sentence(a,1)} Production reasoning bắt đầu từ ${sentence(b,1)}${next?` Heading “${next}” giúp kiểm tra phần còn lại của lifecycle.`:''}`,
 (h,p,L,a,b,prev,next)=>`Vai trò của “${h}” trong ${p.title} là làm rõ ${L[0]} ở đúng vị trí của flow. ${sentence(a,1)} Để tránh học thuộc máy móc, hãy gắn heading này với một signal có thể quan sát: ${sentence(b,1)}${prev&&next?` Nó nằm giữa “${prev}” và “${next}”, nên boundary chuyển giao phải được nói rõ.`:''}`,
 (h,p,L,a,b,prev,next)=>`Một cách học “${h}” hiệu quả là bắt đầu từ ${L[2]}, rồi truy ngược về owner và mechanism. ${sentence(a,1)} Với ${p.title}, diagnostic path đáng tin cậy là ${sentence(b,1)}${next?` Chỉ khi giải thích được bước này mới sang “${next}”.`:''}`,
 (h,p,L,a,b,prev,next)=>`Trong “${h}”, ${p.title} đang thu hẹp vào ${L[1]}. Đặt heading này trên runtime map bằng câu: ${sentence(a,1)} Khi có incident, đừng đổi code trước khi kiểm tra ${sentence(b,1)}${prev?` Hãy giữ assumption từ “${prev}” làm điều kiện đầu vào.`:''}`,
 (h,p,L,a,b,prev,next)=>`“${h}” cần được hiểu như một contract nhỏ bên trong ${p.title}: ${L[0]} phải có owner, lifecycle và observable result. ${sentence(a,1)} Cách bác bỏ hypothesis sai là dùng ${sentence(b,1)}${next?` Sau đó so với contract ở “${next}”.`:''}`,
 (h,p,L,a,b,prev,next)=>`Ở lớp chuyên môn, “${h}” trả lời câu hỏi về ${L[2]}. ${sentence(a,1)} Điều phân biệt hiểu thật với nhớ API là bạn chỉ ra được evidence tương ứng: ${sentence(b,1)}${prev?` Nó tiếp nhận state/assumption từ “${prev}”.`:''}`
];
const answerTemplates=[
 (h,p,L,a,b)=>`Đáp án tốt cho “${h}” phải mô tả đúng ${L[0]} của ${p.title}. Cốt lõi: ${sentence(a,1)} Khi kiểm chứng, dùng ${sentence(b,1)}; nếu evidence không khớp, hypothesis về heading này chưa đứng vững.`,
 (h,p,L,a,b)=>`Với “${h}”, hãy trả lời bằng owner + state + observable effect thay vì kể method. ${sentence(a,1)} Dấu hiệu xác nhận hoặc bác bỏ nằm ở ${sentence(b,1)}.`,
 (h,p,L,a,b)=>`“${h}” nằm trong ${L[1]} của ${p.title}. Mechanism cần nêu là ${sentence(a,1)} Phần production reasoning phải chỉ ra ${sentence(b,1)} trước khi đề xuất fix.`,
 (h,p,L,a,b)=>`Một câu trả lời đạt chuẩn: xác định ${L[2]}, nối nó với ${sentence(a,1)} rồi nêu evidence thực tế từ ${sentence(b,1)}. Không cần lặp toàn bộ API của bài.`,
 (h,p,L,a,b)=>`Ở ${p.title}, “${h}” chỉ được xem là hiểu khi bạn giải thích được vì sao ${sentence(a,1)} Sau đó chỉ ra cách quan sát ${sentence(b,1)} để phân biệt lỗi wiring/framework với lỗi policy/application.`,
 (h,p,L,a,b)=>`Hãy đặt “${h}” lên flow của ${p.title}: ${L[0]} → state/output → failure. ${sentence(a,1)} Verification nên bám vào ${sentence(b,1)}.`
];
function topicFocus(p,h,i){const L=lens(h);const adv=p.advancedStudy||{};const pool=[adv.mechanismChain,adv.runtimeTrace,adv.ownership,adv.apiBoundary,adv.diagnosticPlaybook,adv.failureContract,adv.misconception].filter(Boolean);const a=pool[i%pool.length]||p.summary;const b=pool[(i*3+4)%pool.length]||p.summary;return {L,a,b}}
function rewritePage(slug,p){const a=p.advancedStudy||{},d=p.deepDive||{};const code=(p.codeSamples||[]).map(x=>x.explanation).filter(Boolean);const cases=p.caseStudies||[];const mem=p.memoryAnchors||[];
 const secBodies=[
  ["Mental model — nắm đúng bản chất",clean(p.summary)+(mem[0]?` ${clean(mem[0])}`:'')],
  ["Mechanism — framework thực sự làm gì",`${clean(a.mechanismChain||d.mechanism||p.summary)} ${clean(a.runtimeTrace||'')}`],
  ["Boundary & ownership — ai chịu trách nhiệm",`${clean(a.ownership||d.boundary||'')} ${clean(a.apiBoundary||'')}`],
  ["Production reasoning — debug bằng evidence",`${clean(a.diagnosticPlaybook||d.diagnostic||'')} ${clean(a.failureContract||'')}`],
  ["API / code — nối lý thuyết với cách dùng",code.length?code.join(' '):`${clean(a.apiBoundary||'')} ${clean(a.mechanismChain||'')}`],
  ["Misconception & trade-off — nơi dễ hiểu sai",`${clean(a.misconception||d.misconception||'')} ${cases[0]?.tradeOff?clean(cases[0].tradeOff):''}`],
  ["Interview reasoning — trả lời có chứng cứ",p.interviewQA?.[0]?.expectedAnswer?`${clean(p.interviewQA[0].expectedAnswer)} ${clean(p.interviewQA[0].seniorSignal||'')}`:`${clean(a.ownership||'')} ${clean(a.diagnosticPlaybook||'')}`],
  ["Case lens — biến kiến thức thành quyết định",cases[0]?`${clean(cases[0].scenario||cases[0].context||'')} ${clean(cases[0].solution||cases[0].decision||cases[0].rootCause||'')} ${clean(cases[0].verification||'')}`:`${clean(a.failureContract||'')} ${clean(a.diagnosticPlaybook||'')}`]
 ];
 p.sections=secBodies.filter(x=>x[1]&&x[1].length>30);
 // Rewrite per-heading walkthrough using page-specific knowledge and deterministic sentence shapes.
 p.topicDetails=(p.topicDetails||[]).map((t,i,arr)=>{const {L,a:aa,b}=topicFocus(p,t.title,i);const prev=i?arr[i-1].title:null,next=i<arr.length-1?arr[i+1].title:null;const fn=pick(bodyTemplates,`${slug}|${t.title}|body`);const af=pick(answerTemplates,`${slug}|${t.title}|answer`);return {...t,body:fn(t.title,p,L,aa,b,prev,next),checkpoint:`Tự kiểm tra “${t.title}”: xác định ${L[0]}, nêu một state hoặc side effect, rồi chỉ ra signal dùng để bác bỏ một hypothesis sai.`,checkpointAnswer:af(t.title,p,L,aa,b)} });
 // Rewrite learning goals/checkpoints with page-specific language, avoid global boilerplate.
 const hs=(p.officialOutline||p.topicDetails.map(x=>x.title)).filter(Boolean);const h0=hs[0]||p.title,h1=hs[Math.floor(hs.length/2)]||h0,h2=hs[hs.length-1]||h1;
 p.learningGoals=[
  `Giải thích ${p.title} bằng mental model “${sentence(p.summary,1)}”.`,
  `Trace mechanism từ “${h0}” qua “${h1}” đến “${h2}” và chỉ ra nơi state hoặc ownership đổi tay.`,
  `Dùng evidence production để kiểm tra: ${sentence(a.diagnosticPlaybook||d.diagnostic||p.summary,1)}`,
  `Phản biện misconception của ${p.title}: ${sentence(a.misconception||d.misconception||'',1)}`
 ];
 p.checkpoints=[
  `Không nhìn tài liệu, diễn giải cơ chế: ${sentence(a.mechanismChain||p.summary,1)}`,
  `Chỉ ra boundary quan trọng nhất: ${sentence(a.ownership||d.boundary||p.summary,1)}`,
  `Đưa ra một incident và evidence đầu tiên bạn sẽ lấy: ${sentence(a.diagnosticPlaybook||p.summary,1)}`,
  `Nêu một quyết định “không dùng / không mở rộng” dựa trên failure contract: ${sentence(a.failureContract||a.misconception||p.summary,1)}`
 ];
 // Production Q&A: each question tied to different page field.
 const prod=[
  [`Nếu ${p.title} cho output sai nhưng không có exception, signal nào bạn lấy trước?`,a.diagnosticPlaybook||d.diagnostic],
  [`Boundary nào của ${p.title} dễ bị application code xuyên thủng nhất?`,a.ownership||d.boundary],
  [`Một assumption về lifecycle/state nào của ${p.title} có thể đúng ở local nhưng vỡ ở production?`,a.failureContract||a.misconception],
  [`Bạn sẽ chứng minh misconception nào về ${p.title} bằng test hoặc log?`,a.misconception||d.misconception]
 ];
 p.advancedStudy.productionQA=prod.map(([question,answer],i)=>({question,answer:clean(answer||p.summary)+(i===0?' Evidence phải gắn với boundary quan sát được, không suy từ tên API.':'')}));
 // Revision Q&A — distinct prompts per page with concrete anchors.
 p.revisionQA={
  recall:[
   {question:`Tóm tắt ${p.title} trong ba ý: purpose, owner và state/output.`,answer:`Purpose: ${sentence(p.summary,1)} Owner/boundary: ${sentence(a.ownership||d.boundary||'',1)} Observable behavior: ${sentence(a.runtimeTrace||'',1)}`},
   {question:`“${h0}” và “${h1}” khác nhau ở responsibility nào?`,answer:`Đặt hai heading trên cùng flow của ${p.title}. “${h0}” là điểm trước; “${h1}” là điểm giữa nơi capability/lifecycle tiến thêm một bước. Cơ chế nền để đối chiếu: ${sentence(a.mechanismChain||p.summary,1)}`},
   {question:`Nêu failure mode quan trọng nhất cần nhớ ở ${p.title}.`,answer:clean(a.failureContract||a.misconception||d.misconception||p.summary)}
  ],
  explain:[
   {question:`Vì sao ${p.title} tồn tại trong framework/application thay vì để caller tự xử lý?`,answer:`${clean(a.mechanismChain||p.summary)} Boundary quyết định ai sở hữu phần việc: ${clean(a.ownership||d.boundary||'')}`},
   {question:`Trace runtime của ${p.title} và đánh dấu chỗ khó debug nhất.`,answer:`${clean(a.runtimeTrace||p.summary)} Diagnostic focus: ${clean(a.diagnosticPlaybook||d.diagnostic||'')}`},
   {question:`Giải thích trade-off hoặc hiểu lầm dễ gặp khi áp dụng ${p.title}.`,answer:`${clean(a.misconception||d.misconception||'')} ${clean(a.failureContract||'')}`}
  ],
  apply:[
   {question:`Production có symptom liên quan ${p.title}; bạn sẽ thu thập evidence theo thứ tự nào?`,answer:clean(a.diagnosticPlaybook||d.diagnostic||p.summary)},
   {question:`Bạn sẽ đặt regression test ở boundary nào của ${p.title}?`,answer:`Đặt test ở observable contract gần consumer nhất nhưng vẫn bao phủ failure cần ngăn tái diễn. Boundary của bài: ${clean(a.ownership||d.boundary||p.summary)}`},
   {question:`Khi nào bạn sẽ không mở rộng thêm abstraction quanh ${p.title}?`,answer:`Dừng khi abstraction mới không tạo contract/ownership/variation có ý nghĩa. Misconception/failure cần tránh: ${clean(a.misconception||a.failureContract||p.summary)}`}
  ]
 };
 // Flatten checkpoint QA with answers.
 p.checkpointQA=[...p.revisionQA.recall.slice(0,1),...p.revisionQA.explain.slice(0,1),...p.revisionQA.apply.slice(0,1)];
 // Rewrite senior/follow-up to reduce repeated stock text while preserving Q/A.
 const seniorVariants=[
  `Senior signal: chỉ ra owner, lifetime và evidence cụ thể của ${p.title}; tránh trả lời bằng danh sách method.`,
  `Senior signal: phân biệt framework mechanism với policy application trong ${p.title}, rồi nêu cost của lựa chọn.`,
  `Senior signal: đưa ra hypothesis có thể bác bỏ và regression test tương ứng cho ${p.title}.`,
  `Senior signal: nói được failure path, observability và boundary thay đổi khi workload tăng ở ${p.title}.`,
  `Senior signal: giải thích khi nào convenience của ${p.title} trở thành coupling hoặc hidden state.`
 ];
 const followVariants=[
  `Follow-up: nếu lifecycle chuyển sang long-lived worker hoặc nhiều process, điều gì trong ${p.title} phải kiểm lại?`,
  `Follow-up: metric/log/query/payload nào đủ để chứng minh nhận định của bạn về ${p.title}?`,
  `Follow-up: nếu bỏ Laravel convenience ở đây, application phải tự sở hữu thêm responsibility nào?`,
  `Follow-up: test nào phân biệt lỗi framework wiring với lỗi business policy trong ${p.title}?`,
  `Follow-up: nếu traffic tăng 10×, state/concurrency assumption nào của ${p.title} dễ vỡ trước?`
 ];
 p.interviewQA=(p.interviewQA||[]).map((q,i)=>({...q,seniorSignal:seniorVariants[(hash(slug)+i)%seniorVariants.length],followUp:followVariants[(hash(slug+'f')+i)%followVariants.length]}));
 // Reading path unique and concise.
 p.readingPath=`Bắt đầu từ mental model của ${p.title}; đi qua ${h0} → ${h1} → ${h2}; sau đó dùng code, production evidence, interview Q&A và case study để tự kiểm tra.`;
 return p;
}
for(const [slug,p] of Object.entries(pages)) rewritePage(slug,p);
for(const [slug,p] of Object.entries(pages)){
 const fp=path.join('content/pages',`${slug}.js`);fs.writeFileSync(fp,`window.LVD_PAGES=window.LVD_PAGES||{};\nwindow.LVD_PAGES[${JSON.stringify(slug)}]=${JSON.stringify(p,null,2)};\n`);
}
console.log('upgraded',Object.keys(pages).length,'pages');
