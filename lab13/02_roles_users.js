// Запуск под администратором. Пароли вводятся интерактивно (passwordPrompt), в файле их нет.
use("courses_lab13");
db.createRole({role:"lessonViewer",privileges:[{resource:{db:"courses_lab13",collection:"lessons"},actions:["find"]}],roles:[]});
db.createRole({role:"lessonEditor",privileges:[{resource:{db:"courses_lab13",collection:"lessons"},actions:["find","insert","update","remove"]}],roles:[]});
db.createRole({role:"eventAuditor",privileges:[{resource:{db:"courses_lab13",collection:"audit_events"},actions:["find"]}],roles:[]});
db.createUser({user:"viewer13",pwd:passwordPrompt(),roles:[{role:"lessonViewer",db:"courses_lab13"}]});
db.createUser({user:"editor13",pwd:passwordPrompt(),roles:[{role:"lessonEditor",db:"courses_lab13"}]});
db.createUser({user:"auditor13",pwd:passwordPrompt(),roles:[{role:"eventAuditor",db:"courses_lab13"}]});
printjson(db.getRoles({showPrivileges:true}));
