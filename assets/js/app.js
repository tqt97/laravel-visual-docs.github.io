(() => {
  LVD.buildNav();
  LVD.initSearch();
  const sidebar=document.querySelector('#sidebar');
  document.querySelector('#menuBtn').onclick=()=>sidebar.classList.toggle('open');
  document.querySelector('#themeBtn').onclick=()=>{const root=document.documentElement,next=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=next;localStorage.setItem('theme',next)};
  const saved=localStorage.getItem('theme');if(saved)document.documentElement.dataset.theme=saved;
  addEventListener('hashchange',LVD.route);LVD.route();
})();
