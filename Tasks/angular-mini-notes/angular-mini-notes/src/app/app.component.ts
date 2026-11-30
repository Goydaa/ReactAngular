import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.component.html',
  styles: [`
    nav { display: flex; gap: 8px; padding: 12px 24px; background: white; border-bottom: 1px solid #e2e8f0; }
    nav a { padding: 6px 12px; border-radius: 8px; text-decoration: none; color: #374151; }
    nav a.active { background: #3b82f6; color: white; }
    main { max-width: 700px; margin: 0 auto; padding: 24px; }
  `],
})
export class AppComponent {}
