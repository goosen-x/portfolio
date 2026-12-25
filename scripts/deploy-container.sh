#!/bin/sh
# Выкладка portfolio.gooselabs.ru на goosen. Запускает GitHub Actions по SSH (.github/workflows/deploy.yml).
# Сначала рядом поднимается кандидат. Сайт переключается, только если тот отвечает.
set -eu

name=portfolio
candidate=portfolio-candidate
previous=portfolio-previous
env_file=$HOME/portfolio/.env.production
test "$IMAGE" = ghcr.io/goosen-x/portfolio
printf '%s\n' "$TAG" | grep -Eq '^[0-9a-f]{40}$'

# Образ публичный, вход в реестр не нужен
docker pull -q "$IMAGE:$TAG"

# База заявок общая с pixeltool (таблица site_leads). Строка подключения из секрета DATABASE_URL,
# а если его нет, из .env.production pixeltool на этом же сервере
db=${DATABASE_URL:-}
[ -n "$db" ] || db=$(grep -s '^DATABASE_URL=' ~/pixeltool/.env.production | cut -d= -f2- || true)
if [ -n "$db" ]; then echo "DATABASE_URL для заявок найден"; else echo "WARNING: DATABASE_URL не найден, заявки не будут сохраняться в базу"; fi

# .env.production пересоздаётся на каждой выкладке из секретов репозитория
mkdir -p "$(dirname "$env_file")"
cat > "$env_file" <<ENV
# Production environment variables
NEXT_PUBLIC_YANDEX_METRIKA_ID=${NEXT_PUBLIC_YANDEX_METRIKA_ID:-}
NEXT_PUBLIC_GOOGLE_ANALYTICS_ID=${NEXT_PUBLIC_GOOGLE_ANALYTICS_ID:-}
TELEGRAM_BOT_TOKEN=${TELEGRAM_BOT_TOKEN:-}
TELEGRAM_CHAT_ID=${TELEGRAM_CHAT_ID:-}
TELEGRAM_PROXY_URL=${TELEGRAM_PROXY_URL:-}
TELEGRAM_LEADS_BOT_TOKEN=${TELEGRAM_LEADS_BOT_TOKEN:-}
TELEGRAM_LEADS_CHAT_ID=${TELEGRAM_LEADS_CHAT_ID:-}
DATABASE_URL=$db
NODE_ENV=production
PORT=3004
HOSTNAME=0.0.0.0
ENV

docker network create pixeltool-net >/dev/null 2>&1 || true

start() { # имя [порт наружу]
  docker run -d --name "$1" --restart unless-stopped --network pixeltool-net --env-file "$env_file" \
    ${2:+-p "127.0.0.1:$2:3004"} "$IMAGE:$TAG" >/dev/null
}
answers() { # имя: главная на двух языках и проекты отдаются, ждём до 30 секунд
  for _ in $(seq 1 30); do
    docker exec "$1" node -e "
      Promise.all(['/ru', '/en', '/ru/projects'].map((p) => fetch('http://127.0.0.1:3004' + p)))
        .then((r) => process.exit(r.every((x) => x.ok) ? 0 : 1), () => process.exit(1))" 2>/dev/null && return 0
    sleep 1
  done
  return 1
}

# Прошлая выкладка оборвалась на переключении: возвращаем сайт на старую версию и начинаем сначала
if ! docker inspect "$name" >/dev/null 2>&1 && docker inspect "$previous" >/dev/null 2>&1; then
  docker rename "$previous" "$name"
fi
docker start "$name" >/dev/null 2>&1 || true

docker rm -f "$candidate" >/dev/null 2>&1 || true
if ! { start "$candidate" && answers "$candidate"; }; then
  echo "Новая версия не прошла проверку. Сайт работает на старой" >&2
  docker logs --tail 40 "$candidate" || true
  docker rm -f "$candidate" >/dev/null 2>&1 || true
  exit 1
fi
docker rm -f "$candidate" >/dev/null

# Переключение. Старый контейнер остаётся до проверки нового, чтобы было куда вернуться
docker rm -f "$previous" >/dev/null 2>&1 || true
old=
if docker inspect "$name" >/dev/null 2>&1; then
  old=1
  docker stop "$name" >/dev/null
  docker rename "$name" "$previous"
fi
if ! { start "$name" 3004 && answers "$name"; }; then
  echo "Новая версия не поднялась" >&2
  docker logs --tail 40 "$name" || true
  docker rm -f "$name" >/dev/null 2>&1 || true
  if [ -n "$old" ]; then
    docker rename "$previous" "$name"
    docker start "$name" >/dev/null
    echo "Вернул старую версию" >&2
  fi
  exit 1
fi
docker rm -f "$previous" >/dev/null 2>&1 || true

# Для отката руками остаются три последних образа
docker images "$IMAGE" --format '{{.Tag}}' | grep -v '^latest$' | tail -n +4 |
  xargs -r -I{} docker rmi "$IMAGE:{}" >/dev/null 2>&1 || true
echo "$name работает на $TAG"
