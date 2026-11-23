// Запуск под администратором: mongosh --host 127.0.0.1 -u labadmin -p --authenticationDatabase admin mongo/01_seed.js
use("courses_lab13");
db.lessons.drop(); db.submissions.drop(); db.audit_events.drop();
db.lessons.insertMany([
 {lessonId:1,course:"NoSQL-101",title:"Введение в MongoDB",durationMin:45},
 {lessonId:2,course:"NoSQL-101",title:"CRUD-операции",durationMin:50},
 {lessonId:3,course:"NoSQL-101",title:"Индексы",durationMin:40},
 {lessonId:4,course:"NoSQL-101",title:"Агрегации",durationMin:55},
 {lessonId:5,course:"NoSQL-101",title:"Моделирование связей",durationMin:60},
 {lessonId:6,course:"NoSQL-102",title:"Репликация",durationMin:45},
 {lessonId:7,course:"NoSQL-102",title:"Шардирование",durationMin:50},
 {lessonId:8,course:"NoSQL-102",title:"Транзакции",durationMin:45},
 {lessonId:9,course:"NoSQL-102",title:"Безопасность и RBAC",durationMin:60},
 {lessonId:10,course:"NoSQL-102",title:"Бэкап и восстановление",durationMin:40}
]);
db.submissions.insertMany([
 {submissionId:1,lessonId:1,student:"student_A",score:95},
 {submissionId:2,lessonId:1,student:"student_B",score:80},
 {submissionId:3,lessonId:2,student:"student_A",score:88},
 {submissionId:4,lessonId:2,student:"student_C",score:70},
 {submissionId:5,lessonId:3,student:"student_B",score:92},
 {submissionId:6,lessonId:4,student:"student_C",score:75},
 {submissionId:7,lessonId:5,student:"student_A",score:99},
 {submissionId:8,lessonId:6,student:"student_B",score:85},
 {submissionId:9,lessonId:7,student:"student_C",score:78},
 {submissionId:10,lessonId:8,student:"student_A",score:90}
]);
db.audit_events.insertOne({event:"seed",source:"lab13",ts:new Date()});
print("lessons="+db.lessons.countDocuments()+", submissions="+db.submissions.countDocuments());
