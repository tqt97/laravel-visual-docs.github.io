window.LVD = window.LVD || {};
(() => {
  let currentPage='';
  const sectionHTML=([title,body])=>`<section class="doc-section"><h2 id="${LVD.slug(title)}">${LVD.esc(title)}</h2><p>${LVD.esc(body)}</p></section>`;
  function listBlock(title,items,cls='learning-card'){
    if(!items?.length) return '';
    return `<section class="doc-section ${cls}"><h2 id="${LVD.slug(title)}">${LVD.esc(title)}</h2><ul>${items.map(x=>`<li>${LVD.esc(x)}</li>`).join('')}</ul></section>`;
  }
  function officialHref(page,title){
    const base=page.sources?.[0];
    if(!base) return '#';
    const slug=LVD.slug(title.replaceAll('/',' '));
    return `${base}#${slug}`;
  }
  function outlineBlock(p){
    if(!p.officialOutline?.length)return '';
    return `<section class="doc-section official-outline"><h2 id="official-outline">Lộ trình học theo Laravel 13</h2><p class="section-intro">Đây là các chủ đề trọng tâm của trang Laravel 13 tương ứng. Mỗi mục mở thẳng tài liệu chính thức để bạn đối chiếu source-of-truth trong lúc học.</p><div class="outline-grid">${p.officialOutline.map((x,i)=>`<a class="outline-item" href="${LVD.esc(officialHref(p,x))}" target="_blank" rel="noreferrer"><span>${String(i+1).padStart(2,'0')}</span><strong>${LVD.esc(x)}</strong><em>Official ↗</em></a>`).join('')}</div></section>`;
  }
  function topicDetailsBlock(p){
    if(!p.topicDetails?.length)return '';
    return `<section class="doc-section topic-walkthrough"><h2 id="official-topic-walkthrough">Học sâu theo từng chủ đề</h2><p class="section-intro">Tên heading giữ theo Laravel 13 để bạn tra cứu nhanh; phần diễn giải tập trung vào ý nghĩa, cơ chế chạy, boundary và lỗi dễ gặp — không dịch từng câu một cách máy móc.</p><div class="topic-grid">${p.topicDetails.map((x,i)=>`<article class="topic-card"><span>${String(i+1).padStart(2,'0')}</span><div><div class="topic-title-row"><h3>${LVD.esc(x.title)}</h3>${x.source?`<a href="${LVD.esc(x.source)}" target="_blank" rel="noreferrer" aria-label="Mở ${LVD.esc(x.title)} trên Laravel docs">Docs ↗</a>`:''}</div><p>${LVD.esc(x.body)}</p>${x.checkpoint?`<details class="topic-check study-qa"><summary><strong>${LVD.esc(x.checkpoint)}</strong></summary>${x.checkpointAnswer?`<div class="study-qa-answer"><strong>Đáp án / tiêu chí đạt</strong><p>${LVD.esc(x.checkpointAnswer)}</p></div>`:''}</details>`:''}</div></article>`).join('')}</div></section>`;
  }
  function codeBlock(samples){
    if(!samples?.length)return '';
    return `<section class="doc-section code-lab"><h2 id="code-samples">Code samples — registration, usage và boundary</h2><p class="section-intro">Mỗi snippet dùng để nối mental model với API Laravel thật. Khi đọc, hãy chỉ ra chỗ đăng ký/configure, chỗ resolve dependency và chỗ side effect xảy ra.</p>${samples.map(s=>`<article class="code-sample"><header><div><span>${LVD.esc(s.language||'code')}</span><strong>${LVD.esc(s.title)}</strong></div><button class="copy-code" type="button">Copy</button></header><pre><code>${LVD.esc(s.code)}</code></pre><p>${LVD.esc(s.explanation||'')}</p></article>`).join('')}</section>`;
  }
  function interviewBlock(p){
    if(p.interviewQA?.length){
      return `<section class="doc-section interview-drill interview-answers"><h2 id="interview-drill">Interview lab — câu hỏi, expected reasoning và senior signal</h2><p class="section-intro">Tự trả lời trước khi mở đáp án. Mục tiêu không phải thuộc câu mẫu mà là luyện chuỗi reasoning: problem → mechanism → boundary → evidence → trade-off.</p><div class="interview-answer-grid">${p.interviewQA.map((x,i)=>`<details class="interview-answer"><summary><span>${String(i+1).padStart(2,'0')}</span><strong>${LVD.esc(x.question)}</strong></summary><div class="interview-answer-body"><h4>Expected reasoning</h4><p>${LVD.esc(x.expectedAnswer||'')}</p><h4>Senior signal</h4><p>${LVD.esc(x.seniorSignal||'')}</p>${x.followUp?`<div class="interview-followup"><strong>Follow-up</strong><p>${LVD.esc(x.followUp)}</p></div>`:''}</div></details>`).join('')}</div></section>`;
    }
    if(!p.interviewQuestions?.length)return '';
    return `<section class="doc-section interview-drill"><h2 id="interview-drill">Interview drill — kiểm tra hiểu sâu</h2><p class="section-intro">Đừng trả lời bằng định nghĩa thuộc lòng. Với mỗi câu, cố gắng nói theo flow, đưa một code/API example và kết thúc bằng trade-off hoặc failure mode.</p><ol>${p.interviewQuestions.map(q=>`<li>${LVD.esc(q)}</li>`).join('')}</ol></section>`;
  }
  function masteryBlock(p){
    if(!p.mastery)return '';
    const cards=[
      ['Cơ chế lõi',p.mastery.mechanism],
      ['Dùng đúng trong thực tế',p.mastery.usage],
      ['Failure modes cần nhớ',p.mastery.pitfalls],
      ['Góc phỏng vấn',p.mastery.interview],
      ['Memory anchor',p.mastery.memory],
    ];
    return `<section class="doc-section mastery-zone"><h2 id="mastery-zone">Bản chất cần nắm — từ hiểu đến nhớ lâu</h2><p class="section-intro">Đây là phần ôn nhanh trước khi đi sâu: cơ chế, cách dùng, lỗi production và cách diễn đạt khi phỏng vấn.</p><div class="mastery-grid">${cards.map(([t,b],i)=>`<article class="mastery-card"><span>${String(i+1).padStart(2,'0')}</span><div><h3>${LVD.esc(t)}</h3><p>${LVD.esc(b||'')}</p></div></article>`).join('')}</div></section>`;
  }

  function deepDiveBlock(p){
    if(!p.deepDive)return '';
    const rows=[
      ['Cơ chế thực sự',p.deepDive.mechanism],
      ['Boundary & ownership',p.deepDive.boundary],
      ['Debug bằng evidence',p.deepDive.diagnostic],
      ['Hiểu lầm thường gặp',p.deepDive.misconception],
      ['Mental model để nhớ',p.deepDive.memory],
    ];
    return `<section class="doc-section deep-dive"><h2 id="deep-dive">Deep dive chuyên môn — hiểu framework thay vì nhớ API</h2><p class="section-intro">Năm lát cắt dưới đây là phần bắt buộc nếu bạn muốn dùng chủ đề này để giải thích kiến trúc, debug production hoặc trả lời phỏng vấn senior-level.</p><div class="deep-dive-grid">${rows.map(([t,b],i)=>`<article class="deep-dive-card"><span>${String(i+1).padStart(2,'0')}</span><div><h3>${LVD.esc(t)}</h3><p>${LVD.esc(b||'')}</p></div></article>`).join('')}</div></section>`;
  }


  function qaDetails(items, cls='qa-list'){
    if(!items?.length)return '';
    return `<div class="${cls}">${items.map((x,i)=>{const q=typeof x==='string'?x:x.question;const a=typeof x==='string'?'':x.answer;return `<details class="study-qa"><summary><span>${String(i+1).padStart(2,'0')}</span><strong>${LVD.esc(q||'')}</strong></summary>${a?`<div class="study-qa-answer"><strong>Đáp án / hướng suy luận</strong><p>${LVD.esc(a)}</p></div>`:''}</details>`}).join('')}</div>`;
  }

  function advancedStudyBlock(p){
    if(!p.advancedStudy)return '';
    const a=p.advancedStudy;
    const cards=[['Cơ chế riêng của bài',a.mechanismChain],['Runtime trace',a.runtimeTrace],['Boundary & ownership',a.ownership],['API / integration boundary',a.apiBoundary],['Diagnostic evidence',a.diagnosticPlaybook],['Failure contract',a.failureContract],['Misconception audit',a.misconception]].filter(([,v])=>v);
    return `<section class="doc-section advanced-study"><h2 id="advanced-study">Advanced study — từ API đến production reasoning</h2><p class="section-intro">Không dùng khung giải thích chung. Mỗi card bên dưới chỉ giữ mechanism, boundary, evidence và failure semantics riêng của bài đang đọc.</p><div class="advanced-study-grid">${cards.map(([t,b],i)=>`<article><span>${String(i+1).padStart(2,'0')}</span><h3>${LVD.esc(t)}</h3><p>${LVD.esc(b)}</p></article>`).join('')}</div>${a.productionQA?.length?`<div class="production-questions"><h3>Production questions — tự trả lời trước, mở đáp án sau</h3>${qaDetails(a.productionQA,'production-qa')}</div>`:''}</section>`;
  }

  function revisionBlock(p){
    const data=p.revisionQA||p.revision;
    if(!data)return '';
    const col=(title,label,items)=>`<article class="revision-card"><span>${label}</span><h3>${LVD.esc(title)}</h3>${qaDetails(items,'revision-qa')}</article>`;
    return `<section class="doc-section revision-zone"><h2 id="revision-zone">Ôn luyện theo 3 tầng — nhớ, hiểu, vận dụng</h2><p class="section-intro">Mỗi câu đều có đáp án ẩn. Hãy trả lời thành tiếng hoặc viết ra trước khi mở để tránh cảm giác “đọc thấy quen” nhưng chưa tự giải thích được.</p><div class="revision-grid">${col('Recall — nhớ đúng','01',data.recall)}${col('Explain — nói lại bằng mental model','02',data.explain)}${col('Apply — ra quyết định','03',data.apply)}</div></section>`;
  }

  function checkpointBlock(p){
    const items=p.checkpointQA||[];
    if(items.length)return `<section class="doc-section self-check"><h2 id="self-check-truoc-khi-chuyen-bai">Self-check trước khi chuyển bài</h2><p class="section-intro">Tự trả lời trước; tất cả đáp án mặc định đóng.</p>${qaDetails(items,'checkpoint-qa')}</section>`;
    return listBlock('Self-check trước khi chuyển bài',p.checkpoints||[],'self-check');
  }
  function expertChecklistBlock(p){
    if(!p.expertChecklist?.length)return '';
    return `<section class="doc-section expert-checklist"><h2 id="expert-checklist">Checklist chuyên môn — dấu hiệu bạn thật sự hiểu bài</h2><p class="section-intro">Một câu trả lời senior-level không dừng ở API. Dùng checklist này để tự audit cách bạn giải thích và thiết kế.</p><div class="expert-grid">${p.expertChecklist.map((x,i)=>`<div><span>${String(i+1).padStart(2,'0')}</span><p>${LVD.esc(x)}</p></div>`).join('')}</div></section>`;
  }
  function caseStudyBlock(p){
    if(!p.caseStudies?.length)return '';
    const list=(title,items,cls='')=>items?.length?`<div class="case-panel ${cls}"><h4>${LVD.esc(title)}</h4><ul>${items.map(x=>`<li>${LVD.esc(x)}</li>`).join('')}</ul></div>`:'';
    return `<section class="doc-section case-study-zone"><h2 id="case-studies">Case study chuyên sâu — incident và design review</h2><p class="section-intro">Mỗi case buộc bạn đi từ triệu chứng đến evidence, giả thuyết, boundary sửa và regression test. Đừng mở đáp án trước khi tự vẽ flow và đưa ra ít nhất hai giả thuyết có thể bác bỏ.</p>${p.caseStudies.map((c,idx)=>`<article class="case-study"><header><span>CASE ${String(idx+1).padStart(2,'0')}</span><h3>${LVD.esc(c.title)}</h3></header><p class="case-scenario">${LVD.esc(c.scenario)}</p><div class="case-signal-grid">${list('Triệu chứng cần giải thích',c.symptoms,'symptoms')}${list('Evidence phải thu thập',c.evidence,'evidence')}</div><div class="case-columns"><div><h4>Nhiệm vụ phân tích</h4><ol>${(c.tasks||[]).map(x=>`<li>${LVD.esc(x)}</li>`).join('')}</ol></div><details><summary>Gợi ý phân tích / đáp án khung</summary>${list('Khung suy luận',c.solution,'solution')}${c.rootCause?`<div class="case-decision"><h4>Root cause</h4><p>${LVD.esc(c.rootCause)}</p></div>`:''}${c.decision?`<div class="case-decision"><h4>Decision / boundary sửa</h4><p>${LVD.esc(c.decision)}</p></div>`:''}${list('Verification / regression tests',c.verification,'verification')}${list('Trade-offs cần nói rõ',c.tradeoffs,'tradeoffs')}${c.interview?`<div class="case-interview"><strong>Interview extension</strong><p>${LVD.esc(c.interview)}</p></div>`:''}</details></div></article>`).join('')}</section>`;
  }
  function glossaryFocusBlock(p){
    if(!p.glossaryFocus?.length)return '';
    return `<section class="doc-section glossary-focus"><h2 id="glossary-focus">Thuật ngữ nên nắm trước khi học sâu</h2><p class="section-intro">Các từ dưới đây xuất hiện thường xuyên trong cách Laravel mô tả cơ chế. Hover, focus hoặc tap vào thuật ngữ trong bài để xem nghĩa tiếng Việt; danh sách này giúp bạn chủ động nhớ vocabulary trước khi vào phần internals.</p><div class="glossary-focus-grid">${p.glossaryFocus.map((x,i)=>`<span class="glossary-focus-term"><small>${String(i+1).padStart(2,'0')}</small>${LVD.esc(x)}</span>`).join('')}</div></section>`;
  }

  function prevNextBlock(id){
    const flat=(window.LVD_SECTIONS||[]).flatMap(sec=>sec.items.map(pageId=>({pageId,section:sec.title})));
    const i=flat.findIndex(x=>x.pageId===id); if(i<0)return '';
    const prev=flat[i-1], next=flat[i+1];
    const card=(x,dir)=>{if(!x)return '<span class="lesson-nav-placeholder"></span>';const p=LVD.getPage(x.pageId);return `<a class="lesson-nav-card ${dir}" href="#/${x.pageId}"><small>${dir==='prev'?'← Bài trước':'Bài tiếp theo →'}</small><strong>${LVD.esc(p.title)}</strong><span>${LVD.esc(x.section)}</span></a>`};
    return `<nav class="lesson-nav" aria-label="Điều hướng bài học">${card(prev,'prev')}${card(next,'next')}</nav>`;
  }
  function sourceBlock(p){
    if(!p.sources?.length)return '';
    return `<section class="doc-section"><h2 id="source-map">Tài liệu Laravel 13 để đối chiếu</h2><div class="source-note verified"><strong>Source of truth: Laravel 13 official documentation</strong><p>Bộ tài liệu này diễn giải lại theo mental model, flow và interview-oriented notes. Khi cần API contract hoặc edge case mới nhất, ưu tiên trang official bên dưới.</p></div><ul class="source-list">${p.sources.map(u=>`<li><a href="${LVD.esc(u)}" target="_blank" rel="noreferrer">${LVD.esc(u)}</a></li>`).join('')}</ul></section>`;
  }
  function visuals(p){
    const xs=p.visuals?.length?p.visuals:(p.flow?[p.flow]:[]);
    return xs.map(v=>LVD.flowHTML(v)).join('');
  }
  LVD.render=function render(id,section){
    const p=LVD.getPage(id); if(!p)return;
    currentPage=id; document.title=`${p.title} — ${window.LVD_META.title}`;
    const content=document.querySelector('#content');
    content.innerHTML=`<article>
      <header class="hero"><span class="kicker">${LVD.esc(p.kind)} · ${LVD.esc(p.level)}</span><h1>${LVD.esc(p.title)}</h1><p class="lede">${LVD.esc(p.summary)}</p><div class="meta-row"><span class="chip">Laravel 13 aligned</span><span class="chip">Visual-first</span><span class="chip">Interview-ready</span><span class="chip">Code-supported</span></div><div class="reading-path"><span>Cách học đề xuất</span><p>${LVD.esc(p.readingPath||'')}</p></div></header>
      ${listBlock('Sau bài này bạn phải làm được gì?',p.learningGoals||[],'learning-goals')}
      ${masteryBlock(p)}
      ${deepDiveBlock(p)}
      ${advancedStudyBlock(p)}
      ${glossaryFocusBlock(p)}
      ${outlineBlock(p)}
      ${topicDetailsBlock(p)}
      ${visuals(p)}
      ${p.sections.map(sectionHTML).join('')}
      ${codeBlock(p.codeSamples||[])}
      ${revisionBlock(p)}
      ${interviewBlock(p)}
      ${caseStudyBlock(p)}
      ${expertChecklistBlock(p)}
      ${checkpointBlock(p)}
      ${sourceBlock(p)}
      ${prevNextBlock(id)}
      <div class="footer-note">Laravel Visual Docs · source-grounded · mental model first · flow before memorization.</div>
    </article>`;
    content.querySelectorAll('.copy-code').forEach(btn=>btn.onclick=async()=>{const code=btn.closest('.code-sample').querySelector('code').textContent;try{await navigator.clipboard.writeText(code);btn.textContent='Copied';setTimeout(()=>btn.textContent='Copy',1200)}catch{}});
    LVD.setPageNavActive(id); LVD.bindFlows(); LVD.decorateGlossary(content); LVD.buildToc(id);
    document.querySelector('#sidebar').classList.remove('open');
    if(section){requestAnimationFrame(()=>document.getElementById(section)?.scrollIntoView({block:'start'}));}
    else {window.scrollTo({top:0,behavior:'auto'});content.focus({preventScroll:true});}
  };
  LVD.route=function route(){const [id='overview',section]=LVD.routeParts();if(id===currentPage&&section){document.getElementById(section)?.scrollIntoView({block:'start'});return}LVD.render(id,section);};
})();
