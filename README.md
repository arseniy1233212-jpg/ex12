# NeonLedger

NeonLedger - учебный frontend-проект на тему аналитики криптовалют.  
В проекте есть публичный рекламный сайт и SPA-административная панель.

## Концепция

NeonLedger - cyberpunk crypto intelligence dashboard: сервис для мониторинга криптоактивов, скоринга сигналов, отчетов и управления исследовательской панелью.

## Стек

- Next.js + React
- TypeScript
- Zustand для состояния приложения
- TailwindCSS как CSS-фреймворк
- Recharts для интерактивных графиков
- Lucide React для иконок

## Реализовано

- Публичный сайт: главная, описание сервиса, рынки, контакты
- SPA-админка: авторизация, дашборд, активы, сигналы, отчеты, настройки
- CRUD: активы, сигналы, отчеты
- Маршрутизация через Next App Router
- Mock-данные без собственного backend
- Адаптивная верстка
- Обработка ошибок: форма входа, кастомная 404
- Loading screen и skeleton
- Realtime-поиск и фильтры
- Темная тема и переключатель темы
- Toast-уведомления
- Glassmorphism, hover effects, анимации и chart UI

## Запуск

```bash
npm install
npm run dev
```

После запуска открыть:

```text
http://localhost:3000
```

Админка:

```text
http://localhost:3000/admin
```

Демо-вход:

```text
email: admin@neon.local
password: demo2026
```

Можно ввести любой email и пароль длиной от 4 символов.

## Сборка

```bash
npm run build
npm run start
```

## Структура

```text
app/                 страницы и маршруты Next.js
app/admin/           SPA-админка
components/          переиспользуемые UI-компоненты
lib/mock-data.ts     локальные mock-данные
lib/store.ts         Zustand store
lib/types.ts         типы данных
```

## Git

Пример публикации:

```bash
git init
git add .
git commit -m "Initial NeonLedger crypto analytics app"
git branch -M main
git remote add origin https://github.com/USERNAME/neonledger.git
git push -u origin main
```
"# ex12" 
