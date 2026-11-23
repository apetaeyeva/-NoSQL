#!/usr/bin/env bash
# Пароль админа вводится локально и не сохраняется в файлах.
read -rsp "Пароль labadmin: " P; echo
docker run -d --name mongo-rbac-lab -p 127.0.0.1:27017:27017 \
  -e MONGO_INITDB_ROOT_USERNAME=labadmin -e MONGO_INITDB_ROOT_PASSWORD="$P" mongo:7 --auth
unset P
