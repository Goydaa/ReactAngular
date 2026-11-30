import { Component, inject } from '@angular/core';
import { FavoritesService } from '../favorites.service';

// Отдельный компонент-счётчик. Он и список используют ОДИН и тот же FavoritesService,
// поэтому счётчик обновляется сразу при клике на звезду.
@Component({
  selector: 'app-favorites-counter',
  standalone: true,
  template: `<p class="counter">В избранном: {{ favorites.getCount() }}</p>`,
  styles: [`.counter { font-weight: 600; margin: 0 0 12px; }`],
})
export class FavoritesCounterComponent {
  favorites = inject(FavoritesService);
}
