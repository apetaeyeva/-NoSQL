const d = db.getSiblingDB("courses_lab13");
function t(n, desc, expect, fn){
  let res;
  try { fn(); res = "OK (выполнено)"; }
  catch(e){ res = (e.codeName||"Error") + ": " + e.message.split("\n")[0]; }
  print(`[${n}] ${desc} | ожидается: ${expect} | факт: ${res}`);
}
print('--- viewer13 ---');
t('1','viewer13: find в lessons','OK',()=>d.lessons.findOne({lessonId:1}));
t('2','viewer13: insert в lessons','Unauthorized',()=>d.lessons.insertOne({lessonId:99,title:'x'}));
t('3','viewer13: find в submissions','Unauthorized',()=>d.submissions.findOne({submissionId:1}));
