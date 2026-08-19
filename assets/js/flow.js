window.LVD = window.LVD || {};
(() => {
  const timers = new WeakMap();
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  LVD.flowHTML = function flowHTML(flow) {
    if (!flow) return '';
    return `<div class="visual-stage" data-flow-card>
      <div class="visual-head">
        <div><div class="visual-eyebrow">Interactive mental model</div><div class="visual-title">${LVD.esc(flow.title)}</div><div class="visual-sub">Trace responsibility theo thứ tự; layout tự xuống dòng khi thiếu chiều rộng.</div></div>
        <div class="flow-controls" role="group" aria-label="Điều khiển flow">
          <button data-act="reset" aria-label="Reset flow">↺</button>
          <button data-act="prev" aria-label="Bước trước">←</button>
          <button data-act="play" aria-label="Phát flow">▶</button>
          <button data-act="next" aria-label="Bước tiếp">→</button>
          <button data-act="expand" aria-label="Mở toàn màn hình">⛶</button>
        </div>
      </div>
      <div class="flow-progress" aria-hidden="true"><span></span></div>
      <div class="flow-grid">${flow.nodes.map((n,i)=>`<div class="flow-step" data-step="${i}">
        <div class="flow-node"><span class="flow-index">${String(i+1).padStart(2,'0')}</span><small>${LVD.esc(n[0])}</small><strong>${LVD.esc(n[1])}</strong></div>
        ${i < flow.nodes.length - 1 ? '<span class="flow-connector" aria-hidden="true"><span>→</span></span>' : ''}
      </div>`).join('')}</div>
      <div class="flow-caption" aria-live="polite">Toàn cảnh flow — dùng ▶ hoặc → để trace.</div>
    </div>`;
  };

  function layoutConnectors(card) {
    const steps=[...card.querySelectorAll('.flow-step')];
    steps.forEach((step,i)=>{
      step.classList.remove('turn-down');
      const next=steps[i+1];
      if(next && next.offsetTop > step.offsetTop + 8) step.classList.add('turn-down');
    });
  }

  LVD.bindFlows = function bindFlows() {
    document.querySelectorAll('[data-flow-card]').forEach(card => {
      let step=-1;
      const steps=[...card.querySelectorAll('.flow-step')];
      const caption=card.querySelector('.flow-caption');
      const progress=card.querySelector('.flow-progress span');
      const play=card.querySelector('[data-act="play"]');
      const show=(n)=>{
        step=Math.max(-1,Math.min(steps.length-1,n));
        steps.forEach((x,i)=>{x.classList.toggle('active',i===step);x.classList.toggle('done',step>=0&&i<step)});
        progress.style.width=step<0?'0%':`${((step+1)/steps.length)*100}%`;
        caption.textContent=step<0?'Toàn cảnh flow — dùng ▶ hoặc → để trace.':`Step ${step+1}/${steps.length}: ${steps[step].querySelector('small').textContent} — ${steps[step].querySelector('strong').textContent}`;
        steps[step]?.scrollIntoView({block:'nearest',inline:'nearest',behavior:reduced()?'auto':'smooth'});
      };
      const stop=()=>{const t=timers.get(card);if(t)clearInterval(t);timers.delete(card);play.textContent='▶';play.setAttribute('aria-label','Phát flow')};
      card.onclick=(e)=>{
        const btn=e.target.closest('[data-act]'); if(!btn)return;
        const a=btn.dataset.act;
        if(a==='reset'){stop();show(-1)}
        else if(a==='next'){stop();show(step+1>=steps.length?0:step+1)}
        else if(a==='prev'){stop();show(step<=0?-1:step-1)}
        else if(a==='play'){
          if(timers.get(card)){stop();return}
          play.textContent='❚❚'; play.setAttribute('aria-label','Tạm dừng flow'); show(step<0?0:step);
          timers.set(card,setInterval(()=>{if(step>=steps.length-1){stop();return}show(step+1)}, reduced()?1600:1050));
        }
        else if(a==='expand'){
          card.classList.toggle('fullscreen');
          document.body.classList.toggle('visual-open',card.classList.contains('fullscreen'));
          btn.textContent=card.classList.contains('fullscreen')?'✕':'⛶';
          setTimeout(()=>layoutConnectors(card),50);
        }
      };
      const ro=new ResizeObserver(()=>layoutConnectors(card)); ro.observe(card.querySelector('.flow-grid'));
      show(-1); layoutConnectors(card);
    });
  };
})();
