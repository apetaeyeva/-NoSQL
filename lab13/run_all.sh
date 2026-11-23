#!/usr/bin/env bash
# Порядок запуска (пароли mongosh спросит сам):
set -e
H="--host 127.0.0.1 --quiet"
mongosh $H -u labadmin -p --authenticationDatabase admin mongo/01_seed.js
mongosh $H -u labadmin -p --authenticationDatabase admin mongo/02_roles_users.js
for u in viewer13 editor13 auditor13; do
  mongosh $H -u $u -p --authenticationDatabase courses_lab13 tests/$u.js | tee tests/out_$u.txt
done
