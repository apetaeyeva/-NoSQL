const d = db.getSiblingDB("courses_lab13");
function t(n, desc, expect, fn){
  let res;
  try { fn(); res = "OK (выполнено)"; }
  catch(e){ res = (e.codeName||"Error") + ": " + e.message.split("\n")[0]; }
  print(`[${n}] ${desc} | ожидается: ${expect} | факт: ${res}`);
}
print('--- editor13 ---');
t('4','editor13: find в lessons','OK',()=>d.lessons.findOne({lessonId:1}));
t('5','editor13: insert в lessons','OK',()=>d.lessons.insertOne({lessonId:99,course:'TEST',title:'tmp',durationMin:1}));
t('6','editor13: update в lessons','OK',()=>d.lessons.updateOne({lessonId:99},{$set:{durationMin:2}}));
t('7','editor13: remove из lessons (своя тестовая запись)','OK',()=>d.lessons.deleteOne({lessonId:99}));
t('8','editor13: find в submissions','Unauthorized',()=>d.submissions.findOne({submissionId:1}));
t('9','editor13: find в audit_events','Unauthorized',()=>d.audit_events.findOne());
