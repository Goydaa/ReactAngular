import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  template: `
    <h1>Angular клиент (/angular)</h1>
    <p>API: {{ hello }}</p>
    <p><a href="/">← Перейти в React-клиент</a></p>
    @if (user) {
      <p>Вы вошли как <b>{{ user }}</b></p>
      <button (click)="logout()">Выйти</button>
    } @else {
      <input [(ngModel)]="username" placeholder="логин">
      <input [(ngModel)]="password" type="password" placeholder="пароль">
      <button (click)="login()">Войти</button>
      @if (error) { <p style="color:red">{{ error }}</p> }
    }
  `
})
export class AppComponent implements OnInit {
  user: string | null = null;
  hello = '';
  username = 'user';
  password = 'user';
  error = '';

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadMe();
    this.http.get<{ message: string }>('/api/hello').subscribe(d => this.hello = d.message);
  }

  loadMe() {
    this.http.get<{ name: string }>('/api/auth/me').subscribe({
      next: d => this.user = d.name,
      error: () => this.user = null
    });
  }

  login() {
    this.http.post('/api/auth/login', { username: this.username, password: this.password }).subscribe({
      next: () => { this.error = ''; this.loadMe(); },
      error: () => this.error = 'Неверный логин или пароль'
    });
  }

  logout() {
    this.http.post('/api/auth/logout', {}).subscribe(() => this.user = null);
  }
}
