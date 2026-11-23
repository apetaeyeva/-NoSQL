const d = db.getSiblingDB("courses_lab13");
function t(n, desc, expect, fn){
  let res;
  try { fn(); res = "OK (выполнено)"; }
  catch(e){ res = (e.codeName||"Error") + ": " + e.message.split("\n")[0]; }
  print(`[${n}] ${desc} | ожидается: ${expect} | факт: ${res}`);
}
print('--- auditor13 ---');
t('10','auditor13: find в audit_events','OK',()=>d.audit_events.findOne());
t('11','auditor13: insert в audit_events','Unauthorized',()=>d.audit_events.insertOne({event:'forged'}));
t('12','auditor13: find в lessons','Unauthorized',()=>d.lessons.findOne());
t('13','auditor13: find в submissions','Unauthorized',()=>d.submissions.findOne());
