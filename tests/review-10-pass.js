const fs=require('fs'),path=require('path');const D=require('./load-docs')();
const official=Object.entries(D.pages).filter(([,p])=>p.level==='Official Laravel 13');
const fail=(n,msg)=>{console.error(`PASS ${n} FAIL: ${msg}`);process.exitCode=1};
const ok=(n,msg)=>console.log(`PASS ${n}: ${msg}`);
// 1 coverage / structure
let e=[];for(const [id,p] of official){if(!p.summary||p.sections?.length<8||p.topicDetails?.length!==p.officialOutline?.length)e.push(id)}e.length?fail(1,e.join(',')):ok(1,'69/69 official pages have summary, 8 deep sections and 1:1 official topic walkthrough.');
// 2 domain-depth profile
e=[];for(const [id,p] of official){for(const k of ['mechanism','usage','pitfalls','interview','memory'])if(!p.mastery?.[k]||p.mastery[k].length<55)e.push(`${id}:${k}`)}e.length?fail(2,e.join(',')):ok(2,'Every official page has mechanism, correct-usage, pitfall, interview and memory-anchor depth fields.');
// 3 topic detail readability / semantic leakage
const banned=['ai capability boundary','model output không deterministic','subsystem có convention thống nhất','checkpoint riêng của subsystem'];e=[];for(const [id,p] of official){for(const t of p.topicDetails||[]){if(t.body.length<260)e.push(`${id}/${t.title}:short`);for(const b of banned)if(t.body.toLowerCase().includes(b))e.push(`${id}/${t.title}:${b}`)}}e.length?fail(3,e.slice(0,30).join(',')):ok(3,'Topic explanations are substantial and old cross-domain boilerplate / AI leakage is absent.');
// 4 official links / source-of-truth
e=[];for(const [id,p] of official){if(!p.sources?.[0]?.startsWith('https://laravel.com/docs/13.x/'))e.push(id);for(const t of p.topicDetails||[])if(!t.source?.startsWith('https://laravel.com/docs/13.x/'))e.push(`${id}/${t.title}`)}e.length?fail(4,e.join(',')):ok(4,'Every official page and topic has Laravel 13 source links.');
// 5 code / visual depth
e=[];for(const [id,p] of official){if((p.codeSamples||[]).length<1)e.push(`${id}:code`);if((p.visuals||[]).length<3)e.push(`${id}:visual`);for(const v of p.visuals||[])if((v.nodes||[]).length<4)e.push(`${id}:thin-visual`)}e.length?fail(5,e.join(',')):ok(5,'Every official page has code plus >=3 visual models with >=4 nodes.');
// 6 glossary depth
const glossaryCount=Object.keys(D.glossary).length;if(glossaryCount<150)fail(6,`only ${glossaryCount} terms`);else ok(6,`${glossaryCount} glossary terms support hover/focus/tap explanations.`);
// 7 duplicate / repeated long blocks
const norm=s=>String(s).toLowerCase().replace(/\s+/g,' ').trim();const seen=new Map();let dup=[];for(const [id,p] of official){for(const [h,b] of p.sections||[]){const n=norm(b);if(seen.has(n))dup.push(`${id}/${h} == ${seen.get(n)}`);else seen.set(n,`${id}/${h}`)}}dup.length?fail(7,dup.slice(0,10).join(',')):ok(7,'No exact duplicate deep-section bodies across official pages.');
// 8 interview/revision readiness
e=[];for(const [id,p] of official){if((p.interviewQuestions||[]).length<4||(p.checkpoints||[]).length<4||(p.memoryAnchors||[]).length<3)e.push(id)}e.length?fail(8,e.join(',')):ok(8,'Every official page has interview drills, self-checks and memory anchors.');
// 9 navigation UX contract
const nav=fs.readFileSync('assets/js/navigation.js','utf8'),render=fs.readFileSync('assets/js/render.js','utf8'),css=fs.readFileSync('assets/css/navigation.css','utf8')+fs.readFileSync('assets/css/article.css','utf8');e=[];for(const x of ['nav-group-toggle','aria-expanded','IntersectionObserver'])if(!nav.includes(x))e.push(x);for(const x of ['prevNextBlock','lesson-nav','masteryBlock'])if(!render.includes(x))e.push(x);for(const x of ['nav-group.collapsed','lesson-nav-card','mastery-grid'])if(!css.includes(x))e.push(x);e.length?fail(9,e.join(',')):ok(9,'Collapsible sidebar, realtime TOC, mastery cards and previous/next lesson navigation are wired.');
// 10 release integrity + light mode contrast contract
const article=fs.readFileSync('assets/css/article.css','utf8'),html=fs.readFileSync('index.html','utf8');e=[];if(!article.includes('html[data-theme="light"] .code-sample pre'))e.push('light-code');for(const id of Object.keys(D.pages))if(!html.includes(`content/pages/${id}.js`))e.push(`missing-script:${id}`);e.length?fail(10,e.slice(0,20).join(',')):ok(10,'Light-mode code contrast and page-module loading contracts pass.');
if(process.exitCode)process.exit(process.exitCode);console.log('ALL 10 REVIEW PASSES: PASS');
