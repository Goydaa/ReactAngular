# React: учебные задания (части 2–4)

Одно Vite + React приложение (JavaScript). Меню сверху переключает части курса (React Router, HashRouter).

## Запуск
    npm install
    npm run dev       # http://localhost:5173
    npm run build     # сборка в dist/

## Структура
    src/
      App.jsx                  меню и маршруты /part2 ... /part10
      hooks/                   useLocalStorage, useDebounce, usePrevious
      components/Section.jsx   общая карточка для упражнений
      part2-students/          Каталог студентов + упражнения 1–7 (ч.2)
      part3-usestate/          упражнения 1–4 (ч.3)
      part4-todo/              Todo-приложение + упражнения 5–10 (ч.4)
      part5-api/               useEffect + fetch: практика и упражнения 1–4 (ч.5)
      part6-forms/             формы и useRef: практика и упражнения 1–6 (ч.6)
      part7-storage/           localStorage: мини-проект и упражнения 1–4 (ч.7)
      part8-router/            React Router: практика и упражнения 1–4 (ч.8)
      part9-context/           Context API: практика и упражнения 1–3 (ч.9)
      part10-hooks/            memo/useMemo/useCallback, кастомные хуки, упражнения 1–3 (ч.10)

## Где какое задание
### Часть 2 (part2-students)
| № | Задание | Файл |
|---|---------|------|
| 1 | Footer | components/Footer.jsx |
| 2 | Badge | components/Badge.jsx |
| 3 | «🏆 Отличник» при gpa >= 4.5 | components/StudentCard.jsx |
| 4 | StatCard с icon | components/StatCard.jsx |
| 5 | Аватар (ui-avatars.com, нужен интернет) | components/StudentCard.jsx |
| 6 | SkillsList | components/SkillsList.jsx |
| 7 | StudentList с sortBy (select в StudentsApp.jsx) | components/StudentList.jsx |

### Часть 3 (part3-usestate)
| № | Задание | Файл |
|---|---------|------|
| 1 | Счётчик с шагом | StepCounter.jsx |
| 2 | Переключатель темы | ThemeSwitcher.jsx |
| 3 | Форма логина (кнопка активна при заполненных полях, alert) | LoginForm.jsx |
| 4 | Список покупок | ShoppingList.jsx |

### Часть 4 (part4-todo) — нумерация по порядку списка упражнений ч.4
| № | Задание | Где |
|---|---------|-----|
| 5 | Фильтр по приоритету | TodoApp.jsx (priorityFilter) + components/Filters.jsx |
| 6 | Сортировка алфавит / дата | TodoApp.jsx (sortBy) + components/Toolbar.jsx |
| 7 | Поиск (регистронезависимый) | TodoApp.jsx (search) + components/Toolbar.jsx |
| 8 | Прогресс-бар done/total | components/ProgressBar.jsx |
| 9 | Валидация пустого названия при редактировании | components/TodoItem.jsx |
| 10 | Массовые операции | TodoApp.jsx + components/Toolbar.jsx |

### Часть 5 (part5-api) — нужен интернет
| № | Задание | Файл |
|---|---------|------|
| — | Практика: пользователи (2 эффекта, AbortController) | UsersApp.jsx, api.js |
| 1 | Факты о кошках (catfact.ninja) | CatFact.jsx |
| 2 | Погода (open-meteo: геокодинг → прогноз) | Weather.jsx |
| 3 | Пагинация постов | PostsPagination.jsx |
| 4 | Поиск с debounce 500 мс (setTimeout + cleanup) | DebouncedSearch.jsx |

### Часть 6 (part6-forms)
| № | Задание | Файл |
|---|---------|------|
| — | Практика: форма регистрации (touched, показ пароля) | RegistrationForm.jsx, utils/validation.js |
| 1 | Форма отзыва (звёзды, min 10 символов, сброс) | ReviewForm.jsx |
| 2 | Страна/город: валидация зависит от страны | DependentForm.jsx |
| 3 | Фокус на первом невалидном поле (через refs) | RegistrationForm.jsx, ReviewForm.jsx |
| 4 | Файловый инпут через useRef | FileInput.jsx |
| 5 | «Всё ещё с нами?» через 30 с (useRef + useEffect + cleanup) | InactivityForm.jsx |
| 6 | Многошаговая форма | MultiStepForm.jsx |

### Часть 7 (part7-storage)
| № | Задание | Файл |
|---|---------|------|
| — | Мини-проект: Todo с localStorage | TodoPersist.jsx, hooks/useLocalStorage.js |
| 1 | Счётчик с сохранением | PersistentCounter.jsx |
| 2 | Тема с сохранением (без мигания) | ThemePersist.jsx |
| 3 | Черновик заметки, автосохранение через 500 мс | DraftNote.jsx, hooks/useDebounce.js |
| 4 | «Сбросить всё» с confirm | Part7.jsx |

### Часть 8 (part8-router) — адреса вида /#/part8/...
| № | Задание | Файл |
|---|---------|------|
| — | Практика: layout, Outlet, :userId, 404 | Part8.jsx, pages/ |
| 1 | Блог: /posts, /posts/:postId, /about | pages/PostsList.jsx, PostPage.jsx, About.jsx |
| 2 | Хлебные крошки «Главная / Пользователи / Анна» | Breadcrumbs.jsx, pages/UserProfile.jsx |
| 3 | Защищённый /admin (IS_ADMIN, Navigate) | ProtectedRoute.jsx, pages/Admin.jsx |
| 4 | Фильтр ?city=Москва (useSearchParams) | pages/UsersList.jsx |

Чтобы открыть /part8/admin, поставьте `IS_ADMIN = true` в ProtectedRoute.jsx.

### Часть 9 (part9-context)
| № | Задание | Файл |
|---|---------|------|
| — | Практика: Todo с Context (два контекста + reducer) | context/TasksContext.jsx, components/AddTask.jsx, TaskList.jsx |
| 1 | Тема через Context + localStorage | context/ThemeContext.jsx, components/ThemeDemo.jsx |
| 2 | Авторизация + защищённый маршрут /part9/private | context/AuthContext.jsx, components/RequireAuth.jsx, AuthDemo.jsx |
| 3 | Корзина: Context + useReducer | context/CartContext.jsx, components/CartDemo.jsx |

Кастомные хуки с проверкой на null: part9-context/hooks.js

### Часть 10 (part10-hooks)
| № | Задание | Файл |
|---|---------|------|
| — | Практика: memo + useCallback + useMemo | TaskItem.jsx, TaskListOptimized.jsx |
| 1 | useDebounce, индикатор «печатает...» | SearchDebounce.jsx |
| 2 | usePrevious | PreviousDemo.jsx, hooks/usePrevious.js |
| 3 | Оптимизация списка (счётчики рендеров на экране) | MemoListDemo.jsx |

Редактирование задачи: двойной клик по тексту, Enter — сохранить, Esc — отмена.

## Загрузка на GitHub
    git init
    git add .
    git commit -m "React learning: parts 2-4"
    git branch -M main
    git remote add origin https://github.com/<ваш-логин>/<репозиторий>.git
    git push -u origin main
`node_modules` и `dist` в .gitignore — они не попадут в репозиторий.
