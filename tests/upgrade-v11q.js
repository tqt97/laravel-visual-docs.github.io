const fs=require('fs'), path=require('path');
const dir=path.join(process.cwd(),'content/pages');
function first(s,n=180){s=String(s||'').replace(/\s+/g,' ').trim(); return s.length>n?s.slice(0,n).replace(/\s+\S*$/,'')+'…':s;}
function pick(p){
 const a=p.advancedStudy||{}, d=p.deepDive||{}, m=p.mastery||{};
 return {
  mech:first(a.mechanismChain||d.mechanism||p.summary,190),
  owner:first(a.ownership||d.boundary||m.boundary||p.summary,180),
  failure:first(a.failureContract||a.misconception||d.misconception||m.pitfall||p.summary,180),
  evidence:first(a.diagnosticPlaybook||d.diagnostic||m.debugging||p.summary,190),
  api:first(a.apiBoundary||((p.codeSamples||[])[0]||{}).title||p.summary,170),
  memory:first((p.memoryAnchors||[])[0]||m.memory||p.summary,130)
 };
}
for(const file of fs.readdirSync(dir).filter(x=>x.endsWith('.js'))){
 const full=path.join(dir,file); let txt=fs.readFileSync(full,'utf8');
 const m=txt.match(/window\.LVD_PAGES\["([^"]+)"\]=(\{[\s\S]*\});\s*$/); if(!m) throw Error(file);
 const slug=m[1], p=JSON.parse(m[2]), k=pick(p), t=p.title;
 // Remove stale question-only legacy fields superseded by QA structures.
 delete p.interviewQuestions; delete p.revision;
 // Clean code explanations: page-specific and short, no shared prose tail.
 (p.codeSamples||[]).forEach((c,i)=>{ c.explanation=`${t}: ví dụ ${i+1} cho thấy ${first(k.api,125)}`; });
 // Expert checklist: six different evidence-oriented checks.
 p.expertChecklist=[
  `${t}: mô tả đúng mechanism — ${k.mech}`,
  `${t}: xác định owner — ${k.owner}`,
  `${t}: chỉ ra failure cần phòng — ${k.failure}`,
  `${t}: biết evidence cần lấy — ${k.evidence}`,
  `${t}: nối API với boundary — ${k.api}`,
  `${t}: tự giải thích bằng memory cue — ${k.memory}`
 ];
 // Advanced production answers: each answer attacks a different reasoning axis.
 if(p.advancedStudy){
   const qs=(p.advancedStudy.productionQA||[]);
   const answers=[
    `${t}: bắt đầu ở evidence quan sát được. ${k.evidence} Sau đó đối chiếu failure: ${k.failure}`,
    `${t}: boundary cần kiểm trước là owner của state/decision. ${k.owner} API seam liên quan: ${k.api}`,
    `${t}: kiểm assumption về lifecycle bằng runtime evidence. Mechanism nền: ${k.mech} Failure cần tái hiện: ${k.failure}`,
    `${t}: biến misconception thành một hypothesis có thể bác bỏ. ${k.failure} Dùng evidence: ${k.evidence}`
   ];
   qs.forEach((q,i)=>q.answer=answers[i%answers.length]);
 }
 // Two domain-specific case studies without shared long scaffolding.
 p.caseStudies=[
  {
   title:`Incident lab — ${t}`,
   scenario:`${t}: production lệch khỏi kỳ vọng. Điểm xuất phát là failure “${k.failure}”.`,
   symptoms:[`${t}: output/state không khớp contract.`,`${t}: failure cần tái hiện — ${k.failure}`,`${t}: owner nghi vấn — ${k.owner}`],
   evidence:[`${t}: diagnostic trail — ${k.evidence}`,`${t}: mechanism reference — ${k.mech}`,`${t}: integration seam — ${k.api}`],
   tasks:[`${t}: khoanh vùng owner trước.`,`${t}: dựng timeline từ evidence.`,`${t}: tái hiện failure nhỏ nhất.`,`${t}: khóa regression ở boundary.`],
   rootCause:`${t}: root cause phải giải thích được cả mechanism lẫn failure. Mechanism: ${k.mech} Failure: ${k.failure}`,
   decision:`${t}: sửa tại owner “${k.owner}”. Không mở rộng boundary nếu evidence chưa chứng minh cần thiết.`,
   solution:[`${t}: phục hồi contract tại owner.`,`${t}: giữ API seam rõ — ${k.api}`,`${t}: thêm observability đúng chỗ — ${k.evidence}`],
   verification:[`${t}: reproduce trước fix.`,`${t}: assert contract sau fix.`,`${t}: chạy failure-path regression.`],
   tradeoffs:[`${t}: ưu tiên correctness trước abstraction.`,`${t}: cân chi phí indirection với failure risk.`,`${t}: theo dõi signal sau deploy.`],
   interview:`${t}: trình bày symptom → evidence → owner → root cause → regression; memory cue: ${k.memory}`
  },
  {
   title:`Design review — ${t}`,
   scenario:`${t}: team cân nhắc thay đổi boundary. Constraint chính: “${k.failure}”.`,
   symptoms:[`${t}: responsibility đang khó định vị.`,`${t}: API seam hiện tại — ${k.api}`,`${t}: ownership rule — ${k.owner}`],
   evidence:[`${t}: mechanism cần bảo toàn — ${k.mech}`,`${t}: production signal — ${k.evidence}`],
   tasks:[`${t}: so sánh hai boundary khả thi.`,`${t}: nêu cost của lựa chọn.`,`${t}: chọn contract để test.`,`${t}: định nghĩa trigger xem xét lại.`],
   rootCause:`${t}: design smell xuất hiện khi ownership và runtime mechanism không còn khớp. ${k.owner}`,
   decision:`${t}: chọn boundary giúp owner nhìn thấy rõ; API được đánh giá qua “${k.api}”.`,
   solution:[`${t}: giữ dependency direction có chủ đích.`,`${t}: cô lập failure “${k.failure}”.`,`${t}: document assumption từ mechanism “${k.mech}”.`],
   verification:[`${t}: contract test tại owner.`,`${t}: integration test tại API seam.`,`${t}: regression test cho failure đã nêu.`],
   tradeoffs:[`${t}: simplicity vs isolation.`,`${t}: direct framework use vs explicit boundary.`,`${t}: observability gain vs maintenance cost.`],
   interview:`${t}: defend decision bằng constraint, owner, evidence và test; memory cue: ${k.memory}`
  }
 ];
 const out=`window.LVD_PAGES=window.LVD_PAGES||{};\nwindow.LVD_PAGES[${JSON.stringify(slug)}]=${JSON.stringify(p,null,2)};\n`;
 fs.writeFileSync(full,out);
}
