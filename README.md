# fusion-vue-tailwind-starter

This template should help get you started developing with Vue 3 in Vite.

## Recommended IDE Setup

[VSCode](https://code.visualstudio.com/) + [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Type Support for `.vue` Imports in TS

TypeScript cannot handle type information for `.vue` imports by default, so we replace the `tsc` CLI with `vue-tsc` for type checking. In editors, we need [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) to make the TypeScript language service aware of `.vue` types.

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Type-Check, Compile and Minify for Production

```sh
npm run build
```

### Run Unit Tests with [Vitest](https://vitest.dev/)

```sh
npm run test:unit
```

### Lint with [ESLint](https://eslint.org/)

```sh
npm run lint
```

---

# Развертывание на собственном сервере (Ubuntu 22.04+)

Эта репа — SPA на Vue 3 + Vite. В проде её нужно собрать и отдать как статические файлы через Nginx, а API/бот-верификацию Telegram и БД держать отдельно (Node/Go/etc.).

## 1) Подготовка окружения
- Node.js LTS (>=18), npm
- Nginx + Certbot (если нужен HTTPS)
- PostgreSQL 15+

```sh
# Node
curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -
sudo apt-get install -y nodejs

# Nginx
sudo apt-get update && sudo apt-get install -y nginx

# PostgreSQL
sudo apt-get install -y postgresql postgresql-contrib
```

## 2) Сборка фронтенда
```sh
npm ci
npm run build
# dist/ — готовая сборка
sudo mkdir -p /var/www/cowork-app
sudo cp -r dist/* /var/www/cowork-app/
```

## 3) Nginx конфиг (SPA)
```nginx
server {
  listen 80;  server_name example.com;
  root /var/www/cowork-app;
  index index.html;

  location / {
    try_files $uri $uri/ /index.html;
  }

  # Проксирование API, если бекенд на 3001
  location /api/ {
    proxy_pass http://127.0.0.1:3001/;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
}
```
```sh
sudo tee /etc/nginx/sites-available/cowork-app >/dev/null < nginx.conf
sudo ln -s /etc/nginx/sites-available/cowork-app /etc/nginx/sites-enabled/cowork-app || true
sudo nginx -t && sudo systemctl reload nginx
```
(Опционально) HTTPS: `sudo certbot --nginx -d example.com`.

## 4) PostgreSQL: установка и схема
```sh
sudo -u postgres psql <<'SQL'
CREATE USER cowork WITH PASSWORD 'STRONG_PASSWORD';
CREATE DATABASE cowork OWNER cowork;
GRANT ALL PRIVILEGES ON DATABASE cowork TO cowork;
SQL
```

Минимальная схема (соответствует сущностям в админке):
```sql
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE IF NOT EXISTS spaces (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS rooms (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  capacity INT NOT NULL,
  price_per_hour INT NOT NULL,
  space_id UUID NOT NULL REFERENCES spaces(id) ON DELETE CASCADE,
  description TEXT,
  images TEXT[] DEFAULT '{}'
);

CREATE TABLE IF NOT EXISTS tags (
  name TEXT PRIMARY KEY
);

CREATE TABLE IF NOT EXISTS room_tags (
  room_id UUID REFERENCES rooms(id) ON DELETE CASCADE,
  tag_name TEXT REFERENCES tags(name) ON DELETE CASCADE,
  PRIMARY KEY (room_id, tag_name)
);

CREATE TABLE IF NOT EXISTS filters (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('toggle','range','select')),
  options TEXT[]
);

CREATE TABLE IF NOT EXISTS promotions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  text TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS news (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  date TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS users (
  id BIGINT PRIMARY KEY, -- telegram id
  username TEXT,
  first_name TEXT,
  last_name TEXT,
  photo_url TEXT
);

CREATE TABLE IF NOT EXISTS roles (
  name TEXT PRIMARY KEY
);

CREATE TABLE IF NOT EXISTS user_roles (
  user_id BIGINT REFERENCES users(id) ON DELETE CASCADE,
  role_name TEXT REFERENCES roles(name) ON DELETE CASCADE,
  PRIMARY KEY (user_id, role_name)
);

CREATE TABLE IF NOT EXISTS bookings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  room_id UUID NOT NULL REFERENCES rooms(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  slot TEXT NOT NULL,
  total_price INT NOT NULL
);

CREATE UNIQUE INDEX IF NOT EXISTS bookings_unique_slot ON bookings(room_id, date, slot);
```

Тестовая БД:
```sh
sudo -u postgres createdb cowork_test -O cowork
```

## 5) Бэкенд и Telegram auth
В репозитории нет бэкенда — его нужно поднять отдельно (например, Node.js с Express/Fastify):
- endpoint POST /api/auth/telegram — проверка initData (HMAC-SHA256 с BOT_TOKEN) по докам TG WebApp и создание/обновление пользователя в БД
- CRUD для сущностей из схемы, проверки ролей (роль `admin` через user_roles)
- транзакционная проверка уникальности слота перед созданием брони

Переменные окружения для бэкенда:
- DATABASE_URL=postgres://cowork:STRONG_PASSWORD@127.0.0.1:5432/cowork
- DATABASE_URL_TEST=postgres://cowork:STRONG_PASSWORD@127.0.0.1:5432/cowork_test
- BOT_TOKEN=123456:ABC-DEF...
- APP_ORIGIN=https://example.com

## 6) Бэкенд (Node.js/Express)
Переменные окружения:
- DATABASE_URL=postgres://cowork:STRONG_PASSWORD@127.0.0.1:5432/cowork
- BOT_TOKEN=123456:ABC-DEF
- ADMIN_IDS=12345,67890 (ID телеграм админов)
- APP_ORIGIN=https://example.com (для CORS)
- PORT=3001

Миграции БД:
```sh
psql "$DATABASE_URL" -f server/migrations/001_init.sql
```
Запуск API:
```sh
# Реальная БД (PostgreSQL)
npm run server
# Фейковая БД (файл server/data.json)
npm run server:fake
```
Эндпоинты: /api/health, /api/auth/telegram, /api/{spaces,rooms,tags,filters,promotions,news,bookings}

## 7) CI/CD и тесты
- CI: `npm ci && npm run lint && npm run type-check && npm run build && npm run test:unit`
- e2e smoke: проверка, что Nginx отдаёт index.html 200 и API /api/health 200
- миграции: применяйте server/migrations/*.sql к prod/test при релизе

## 8) Обновления
```sh
git pull
npm ci && npm run build
sudo rm -rf /var/www/cowork-app/*
sudo cp -r dist/* /var/www/cowork-app/
sudo systemctl reload nginx
```
