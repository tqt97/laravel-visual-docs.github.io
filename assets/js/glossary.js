window.LVD = window.LVD || {};
(() => {
  let popover;
  function ensurePopover(){
    if(popover) return popover;
    popover=document.createElement('div'); popover.className='glossary-popover'; popover.setAttribute('role','tooltip'); popover.hidden=true; document.body.appendChild(popover); return popover;
  }
  function show(el){
    const term=el.dataset.term, def=(window.LVD_GLOSSARY||{})[term]; if(!def)return;
    const p=ensurePopover(); p.innerHTML=`<strong>${LVD.esc(term)}</strong><p>${LVD.esc(def)}</p>`; p.hidden=false;
    const r=el.getBoundingClientRect(), pr=p.getBoundingClientRect();
    const left=Math.min(innerWidth-pr.width-12,Math.max(12,r.left+r.width/2-pr.width/2));
    const below=r.bottom+10; const top=(below+pr.height<innerHeight-10)?below:Math.max(10,r.top-pr.height-10);
    p.style.left=`${left}px`;p.style.top=`${top}px`; el.setAttribute('aria-expanded','true');
  }
  function hide(el){ if(popover) popover.hidden=true; el?.setAttribute('aria-expanded','false'); }

  LVD.decorateGlossary=function decorateGlossary(root){
    const terms=Object.keys(window.LVD_GLOSSARY||{}).sort((a,b)=>b.length-a.length);
    if(!terms.length)return;
    const pattern=new RegExp(`\\b(${terms.map(t=>t.replace(/[.*+?^${}()|[\\]\\]/g,'\\$&')).join('|')})\\b`,'gi');
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode(node){
      const p=node.parentElement; if(!p||!node.nodeValue.trim())return NodeFilter.FILTER_REJECT;
      if(p.closest('a,button,code,pre,h1,h2,h3,.source-list,.glossary-term,.flow-controls,.nav-link'))return NodeFilter.FILTER_REJECT;
      return pattern.test(node.nodeValue)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT;
    }});
    const nodes=[]; while(walker.nextNode())nodes.push(walker.currentNode);
    nodes.forEach(node=>{
      pattern.lastIndex=0; const text=node.nodeValue; let last=0,m; const frag=document.createDocumentFragment();
      while((m=pattern.exec(text))){
        if(m.index>last)frag.append(text.slice(last,m.index));
        const canonical=terms.find(t=>t.toLowerCase()===m[0].toLowerCase())||m[0];
        const span=document.createElement('span');span.className='glossary-term';span.tabIndex=0;span.dataset.term=canonical;span.setAttribute('role','button');span.setAttribute('aria-expanded','false');span.textContent=m[0];frag.append(span);last=m.index+m[0].length;
      }
      if(last<text.length)frag.append(text.slice(last));node.replaceWith(frag);
    });
    root.querySelectorAll('.glossary-term').forEach(el=>{
      el.addEventListener('mouseenter',()=>show(el));el.addEventListener('mouseleave',()=>hide(el));
      el.addEventListener('focus',()=>show(el));el.addEventListener('blur',()=>hide(el));
      el.addEventListener('click',(e)=>{e.stopPropagation(); if(el.getAttribute('aria-expanded')==='true')hide(el);else show(el)});
      el.addEventListener('keydown',(e)=>{if(e.key==='Escape'){hide(el);el.blur()}});
    });
  };
  document.addEventListener('click',()=>{if(popover)popover.hidden=true});
  addEventListener('scroll',()=>{if(popover)popover.hidden=true},{passive:true});
})();
