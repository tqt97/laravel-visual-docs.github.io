window.LVD = window.LVD || {};
(() => {
  let observer = null;
  let activePage = null;
  let raf = 0;

  LVD.buildNav = function buildNav() {
    const nav = document.querySelector('#nav');
    nav.innerHTML = (window.LVD_SECTIONS || []).map((sec, index) => `
      <section class="nav-group collapsed" data-section="${LVD.esc(sec.id)}">
        <button class="nav-group-toggle" type="button" aria-expanded="false" aria-controls="nav-group-${index}">
          <span class="nav-title">${LVD.esc(sec.title)}</span><span class="nav-chevron" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false"><path d="m6.5 9 5.5 5.5L17.5 9"/></svg></span>
        </button>
        <div class="nav-group-items" id="nav-group-${index}" hidden>
          ${sec.items.map(id => {
            const p = LVD.getPage(id);
            return `<a class="nav-link" data-id="${id}" href="#/${id}"><span>${LVD.esc(p.title)}</span></a>`;
          }).join('')}
        </div>
      </section>`).join('');
    nav.querySelectorAll('.nav-group-toggle').forEach(btn => btn.addEventListener('click', () => {
      const group=btn.closest('.nav-group'); const items=group.querySelector('.nav-group-items');
      const open=btn.getAttribute('aria-expanded')==='true';
      btn.setAttribute('aria-expanded', String(!open)); group.classList.toggle('collapsed', open); items.hidden=open;
    }));
  };

  function setTocState(index) {
    const links = [...document.querySelectorAll('#toc [data-toc-index]')];
    links.forEach((link, i) => {
      link.classList.toggle('active', i === index);
      link.classList.toggle('passed', i < index);
      if (i === index) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current');
    });
  }

  function updateReadingProgress() {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      const article = document.querySelector('#content article');
      if (!article) return;
      const rect = article.getBoundingClientRect();
      const total = Math.max(1, article.scrollHeight - innerHeight + 80);
      const progressed = Math.min(total, Math.max(0, -rect.top + 80));
      document.documentElement.style.setProperty('--reading-progress', `${(progressed / total) * 100}%`);
    });
  }

  LVD.buildToc = function buildToc(pageId) {
    activePage = pageId;
    if (observer) observer.disconnect();
    const toc = document.querySelector('#toc');
    const headings = [...document.querySelectorAll('#content h2')];
    toc.innerHTML = `<div class="toc-head"><div class="nav-title">On this page</div><div class="toc-progress"><span></span></div></div>${headings.map((h, i) => `
      <a href="#/${pageId}/${h.id}" data-toc-index="${i}" data-target="${h.id}">
        <span class="toc-dot"></span><span>${LVD.esc(h.textContent)}</span>
      </a>`).join('')}`;

    toc.onclick = (e) => {
      const link = e.target.closest('[data-target]');
      if (!link) return;
      e.preventDefault();
      const el = document.getElementById(link.dataset.target);
      if (!el) return;
      el.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start'});
      history.replaceState(null, '', `#/${pageId}/${link.dataset.target}`);
    };

    observer = new IntersectionObserver((entries) => {
      const visible = entries.filter(x => x.isIntersecting).sort((a,b) => a.boundingClientRect.top - b.boundingClientRect.top);
      let current = visible[0]?.target;
      if (!current) {
        const passed = headings.filter(h => h.getBoundingClientRect().top <= 128);
        current = passed[passed.length - 1] || headings[0];
      }
      if (!current) return;
      const index = headings.indexOf(current);
      setTocState(index);
      if (location.hash.startsWith(`#/${activePage}`)) history.replaceState(null, '', `#/${activePage}/${current.id}`);
    }, {rootMargin:'-88px 0px -68% 0px', threshold:[0, 0.05, 0.25, 1]});
    headings.forEach(h => observer.observe(h));
    setTocState(0);
    updateReadingProgress();
  };

  LVD.setPageNavActive = function setPageNavActive(id) {
    document.querySelectorAll('.nav-link').forEach(a => a.classList.toggle('active', a.dataset.id === id));
    const active = document.querySelector(`.nav-link[data-id="${CSS.escape(id)}"]`);
    document.querySelectorAll('.nav-group').forEach(g=>g.classList.remove('has-active'));
    if(active){
      const group=active.closest('.nav-group');
      if(group) group.classList.add('has-active');
      // Groups intentionally remain collapsed by default. The active group is marked
      // on its header so the reader can locate it without forcing navigation open.
    }
  };

  addEventListener('scroll', updateReadingProgress, {passive:true});
  addEventListener('resize', updateReadingProgress, {passive:true});
})();
