window.LVD = window.LVD || {};
(() => {
  LVD.initSearch=function initSearch(){
    const dialog=document.querySelector('#searchDialog'),input=document.querySelector('#searchInput'),results=document.querySelector('#searchResults');
    function search(q){q=q.trim().toLocaleLowerCase('vi');if(!q){results.innerHTML='<div class="search-empty">Nhập concept, API, pattern hoặc official heading.</div>';return}
      const re=new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'g');
      const matches=Object.entries(window.LVD_PAGES||{}).map(([id,p])=>{const hay=[p.title,p.summary,...(p.sections||[]).flat(),...(p.learningGoals||[]),...(p.checkpoints||[]),...(p.officialOutline||[]),...(p.codeSamples||[]).flatMap(x=>[x.title,x.code,x.explanation])].join(' ').toLocaleLowerCase('vi');return{id,p,score:(hay.match(re)||[]).length};}).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).slice(0,18);
      results.innerHTML=matches.length?matches.map(({id,p})=>`<a class="search-item" href="#/${id}" data-search-nav><strong>${LVD.esc(p.title)}</strong><small>${LVD.esc(p.kind)} · ${LVD.esc(p.summary)}</small></a>`).join(''):'<div class="search-empty">Không tìm thấy nội dung phù hợp.</div>';
    }
    function open(){dialog.showModal();input.value='';search('');setTimeout(()=>input.focus(),0)}
    document.querySelector('#searchBtn').onclick=open;document.querySelector('#closeSearch').onclick=()=>dialog.close();input.oninput=()=>search(input.value);results.onclick=e=>{if(e.target.closest('[data-search-nav]'))dialog.close()};addEventListener('keydown',e=>{if(e.key==='/'&&!['INPUT','TEXTAREA'].includes(document.activeElement.tagName)){e.preventDefault();open()}if(e.key==='Escape'&&dialog.open)dialog.close()});
  };
})();
