// Вся работа с API — в одном месте. Компоненты не знают про URL и структуру ответа.
const BASE = 'https://jsonplaceholder.typicode.com';

// Универсальный fetch: проверяет res.ok (fetch сам не бросает ошибку на 404/500)
// и парсит JSON.
export async function fetchJson(url, options = {}) {
  const res = await fetch(url, options);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}${res.statusText ? ': ' + res.statusText : ''}`);
  }
  return res.json();
}

// Обёртка для jsonplaceholder
export function apiFetch(path, options = {}) {
  return fetchJson(`${BASE}${path}`, options);
}

export function getUsers(signal) {
  return apiFetch('/users', { signal });
}

export function getUserById(id, signal) {
  return apiFetch(`/users/${id}`, { signal });
}

// Упр. 3: пагинация
export function getPosts(page, limit, signal) {
  return apiFetch(`/posts?_page=${page}&_limit=${limit}`, { signal });
}

// Упр. 4: поиск (jsonplaceholder поддерживает полнотекстовый параметр q)
export function searchPosts(query, signal) {
  return apiFetch(`/posts?q=${encodeURIComponent(query)}&_limit=5`, { signal });
}
