import { Injectable } from '@angular/core';

// Хранит ID избранных задач. providedIn: 'root' → один общий экземпляр на всё приложение,
// поэтому и список, и счётчик видят одни и те же данные.
@Injectable({ providedIn: 'root' })
export class FavoritesService {
  private ids = new Set<number>();

  // Добавляет ID, если его нет; удаляет, если есть
  toggle(id: number): void {
    if (this.ids.has(id)) {
      this.ids.delete(id);
    } else {
      this.ids.add(id);
    }
  }

  isFavorite(id: number): boolean {
    return this.ids.has(id);
  }

  getCount(): number {
    return this.ids.size;
  }

  // Для пункта 6: убрать ID, не добавляя его, если его не было (toggle для этого не подходит)
  remove(id: number): void {
    this.ids.delete(id);
  }
}
