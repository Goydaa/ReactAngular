# Angular: «Мини-заметки» + «Избранное + счётчик»

Angular 18, standalone-компоненты, роутинг, HttpClient, Reactive Forms, json-server.

## Запуск (два терминала)
    npm install
    npm run api       # json-server: http://localhost:3000/notes
    npm start         # приложение:  http://localhost:4200

## Продакшен-сборка
    npm run build
    npm run serve:dist     # http-server dist/my-app/browser

## Где что
| Задание | Файлы |
|---------|-------|
| Роутинг (home, notes-list, note-form, `**` → редирект) | src/app/app.routes.ts, src/main.ts, src/app/app.component.html |
| Сервис API (getNotes, addNote, deleteNote) | src/app/note.service.ts |
| Список заметок: загрузка / ошибка / удаление / @empty | src/app/notes-list/ |
| Форма создания: валидация, сообщения | src/app/note-form/ |
| Избранное: FavoritesService (Set, toggle, isFavorite, getCount) | src/app/favorites.service.ts |
| Задачи + звёздочка | src/app/todo.service.ts, src/app/todo-list/ |
| Счётчик «В избранном: X» | src/app/favorites-counter/ |
| Пункт 6: удаление задачи убирает её из избранного | TodoService.delete → FavoritesService.remove |

Страница задач: http://localhost:4200/todos

## Проверка (из критериев)
- Остановите json-server и обновите /notes — появится сообщение об ошибке.
- Кнопка «Создать» неактивна, пока поля невалидны.
- Создание/удаление отражаются в db.json.
- Звезда меняет счётчик сразу; удаление избранной задачи уменьшает счётчик.
