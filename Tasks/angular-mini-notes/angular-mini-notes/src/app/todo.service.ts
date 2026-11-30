import { Injectable, inject } from '@angular/core';
import { FavoritesService } from './favorites.service';

export interface Todo {
  id: number;
  title: string;
}

@Injectable({ providedIn: 'root' })
export class TodoService {
  private favorites = inject(FavoritesService);
  private nextId = 4;

  private todos: Todo[] = [
    { id: 1, title: 'Изучить сервисы' },
    { id: 2, title: 'Понять Dependency Injection' },
    { id: 3, title: 'Сделать избранное' },
  ];

  getTodos(): Todo[] {
    return this.todos;
  }

  add(title: string): void {
    this.todos = [...this.todos, { id: this.nextId++, title }];
  }

  // Пункт 6: при удалении задачи убираем её ID и из избранного
  delete(id: number): void {
    this.todos = this.todos.filter((t) => t.id !== id);
    this.favorites.remove(id);
  }
}
