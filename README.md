# Проект из playground

Vue + Fastify + MongoDB.

## 1. Что установить

1. **Node.js 26.13.1 LTS** — https://nodejs.org/en/download (файл .msi). При установке не снимайте галку «Add to PATH».
2. **MongoDB Community Server 9.0.8** — https://www.mongodb.com/try/download/community (Windows x64, файл .msi). Может потребоваться VPN.
   На шаге «Installation Options» включите **Install MongoDB as a Service**, тогда сервер запускается вместе с Windows.

Проверка в PowerShell:

```powershell
node -v
mongod --version
```

Должно быть `v26.13.1` и `db version v9.0.8`.

## 2. Запуск

Распакуйте архив в папку без кириллицы и пробелов, например `C:\projects\play`, и выполните в PowerShell:

```powershell
npm install
npm run seed
npm run dev
```

Откройте в браузере http://localhost:5173. Остановка обоих серверов — `Ctrl+C`.

`npm install` достаточно выполнить один раз: зависимости фронтенда и бэкенда ставятся вместе.
`npm run seed` очищает коллекции и загружает в них данные из `database/seed.json` — запускайте её
снова после того, как поменяли базу в playground.

Если `npm run dev` не запускается, откройте два окна PowerShell и выполните в каждом `cd C:\projects\play`,
а затем в первом `npm run dev -w backend`, во втором `npm run dev -w frontend`.

## 3. Сборка

```powershell
npm run build
npm run start
npm run preview -w frontend
```

`npm run build` собирает бэкенд в `backend/dist` и фронтенд в `frontend/dist` без проверки типов.
`npm run start` запускает собранный бэкенд на http://127.0.0.1:3000, а `npm run preview -w frontend` —
собранный фронтенд на `http://localhost:4173`.
