# Учебные задания: React, TypeScript, C++, Angular

Пять независимых проектов в одной папке. Каждый запускается отдельно (`npm install` внутри папки).

## Где что искать

| Что делали | Папка | Запуск |
|------------|-------|--------|
| React, части 2–10 (компоненты, useState, API, формы, localStorage, роутинг, Context, хуки) | `react-learning/` | `npm install && npm run dev` |
| React + TypeScript, часть 14 (финальный проект + домашка) | `react-task-tracker-ts/` | `npm install && npm run dev` |
| C++: условные конструкции, 15 упражнений | `cpp-conditions/` | `g++ -std=c++17 ex01_sign.cpp -o ex01` |
| Angular: «Мини-заметки» + «Избранное + счётчик» | `angular-mini-notes/` | `npm install`, затем `npm run api` и `npm start` |
| ASP.NET Core + React (/) + Angular (/angular) в одном приложении | `hybrid-app/` | см. `hybrid-app/README.md` |

Подробные таблицы «задание → файл» лежат в README каждой папки.

## Быстрый указатель

### react-learning (меню сверху = части курса)
| Часть | Папка в src/ | Адрес в приложении |
|-------|--------------|--------------------|
| 2 Компоненты и пропсы (упр. 1–7) | part2-students | /#/part2 |
| 3 useState (упр. 1–4) | part3-usestate | /#/part3 |
| 4 Todo (упр. 5–10) | part4-todo | /#/part4 |
| 5 useEffect и API (упр. 1–4) | part5-api | /#/part5 |
| 6 Формы и useRef (упр. 1–6) | part6-forms | /#/part6 |
| 7 localStorage (упр. 1–4) | part7-storage | /#/part7 |
| 8 Роутинг (упр. 1–4) | part8-router | /#/part8 |
| 9 Context API (упр. 1–3) | part9-context | /#/part9 |
| 10 Продвинутые хуки (упр. 1–3) | part10-hooks | /#/part10 |

### react-task-tracker-ts (часть 14)
- 1.1 фильтр «Избранные» → `src/pages/TasksPage.tsx`
- 1.2 «Очистить избранное» → `src/components/Layout.tsx`, `src/context/FavoritesContext.tsx`
- 1.3 пустые состояния → `src/components/EmptyState.tsx`
- вариант А (поиск + debounce) → `src/hooks/useDebounce.ts`, `TasksPage.tsx`

### angular-mini-notes
- Заметки (роутинг, сервис, список, форма) → `src/app/notes-list/`, `note-form/`, `note.service.ts`
- Избранное + счётчик → `favorites.service.ts`, `todo.service.ts`, `todo-list/`, `favorites-counter/` (страница `/todos`)

### hybrid-app
- Сервер, маршруты и cookie-авторизация → `HybridApp.Server/Program.cs`, `Controllers/`
- Сборка при публикации → `HybridApp.Server/HybridApp.Server.csproj`
- Клиенты → `HybridApp.Server/ClientApp/react`, `ClientApp/angular`

## Загрузка на GitHub
    git init
    git add .
    git commit -m "Учебные задания"
    git branch -M main
    git remote add origin https://github.com/<логин>/<репозиторий>.git
    git push -u origin main

`node_modules`, `dist` и `.angular` исключены через `.gitignore` внутри каждого проекта.
