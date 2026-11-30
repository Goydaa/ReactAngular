# HybridApp: ASP.NET Core + React (/) + Angular (/angular)

## 0. Требования
- .NET SDK 8+ (`dotnet --version`). Если у вас не 8 — поменяйте TargetFramework в HybridApp.Server.csproj.
- Node.js LTS: `winget install -e --id OpenJS.NodeJS.LTS`
  (winget сам добавляет в PATH; перезапустите терминал/Visual Studio. Проверка: `node -v`, `npm -v`.
  Если не нашёлся: Параметры среды -> Переменные среды -> Path -> Создать -> C:\Program Files\nodejs)

## 1. Установка зависимостей (один раз)
    cd HybridApp.Server/ClientApp/react   && npm install
    cd ../angular                          && npm install

## 2. Разработка (3 терминала)
1) Сервер:  cd HybridApp.Server && dotnet run --launch-profile https   (https://localhost:7000)
2) React:   cd HybridApp.Server/ClientApp/react   && npm run dev       (http://localhost:5173)
3) Angular: cd HybridApp.Server/ClientApp/angular && npm start         (http://localhost:4200/angular/)

Оба фронта проксируют /api на сервер. Логин: user / user.
Кука SharedAuth общая (cookie не привязаны к порту), вход в одном клиенте виден в другом.

## 3. Production (всё на одном порту)
    cd HybridApp.Server
    dotnet publish -c Release -o ../publish
    cd ../publish
    dotnet HybridApp.Server.dll --urls "https://localhost:7000"
Открыть: https://localhost:7000/ (React) и https://localhost:7000/angular/ (Angular)

## Структура
    HybridApp.Server/
      Program.cs            маршруты, fallback, cookie-auth
      Controllers/          AuthController, HelloController
      ClientApp/react/      Vite + React + TS (base "/")
      ClientApp/angular/    Angular 18 (baseHref "/angular/")
