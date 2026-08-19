const fs=require('fs'),vm=require('vm'),path=require('path');
module.exports=function loadDocs(){
  const ctx={window:{}};ctx.window.window=ctx.window;vm.createContext(ctx);
  vm.runInContext(fs.readFileSync('content/manifest.js','utf8'),ctx);
  vm.runInContext(fs.readFileSync('content/glossary.js','utf8'),ctx);
  for(const f of fs.readdirSync('content/pages').filter(x=>x.endsWith('.js')).sort()) vm.runInContext(fs.readFileSync(path.join('content/pages',f),'utf8'),ctx);
  return {meta:ctx.window.LVD_META,sections:ctx.window.LVD_SECTIONS,pages:ctx.window.LVD_PAGES,glossary:ctx.window.LVD_GLOSSARY};
};
