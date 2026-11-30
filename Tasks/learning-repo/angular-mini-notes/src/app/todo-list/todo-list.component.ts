import { Component, inject } from '@angular/core';
import { FavoritesCounterComponent } from '../favorites-counter/favorites-counter.component';
import { FavoritesService } from '../favorites.service';
import { Todo, TodoService } from '../todo.service';

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [FavoritesCounterComponent],
  templateUrl: './todo-list.component.html',
  styles: [`
    .row { display: flex; align-items: center; gap: 10px; }
    .row span.title { flex: 1; }
    .star { background: none; border: none; font-size: 20px; filter: grayscale(1); opacity: 0.45; }
    .star.filled { filter: none; opacity: 1; }
    .add { display: flex; gap: 8px; margin-bottom: 12px; }
    .add input { flex: 1; padding: 8px; }
  `],
})
export class TodoListComponent {
  private todoService = inject(TodoService);
  favorites = inject(FavoritesService); // public — используется в шаблоне

  // getter: всегда актуальный список (сервис при удалении создаёт новый массив)
  get todos(): Todo[] {
    return this.todoService.getTodos();
  }

  add(title: string): void {
    const trimmed = title.trim();
    if (trimmed) this.todoService.add(trimmed);
  }

  remove(id: number): void {
    this.todoService.delete(id); // сервис сам уберёт ID и из избранного
  }
}
