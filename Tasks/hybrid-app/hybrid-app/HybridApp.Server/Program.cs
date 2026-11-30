using Microsoft.AspNetCore.Authentication.Cookies;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();

// Общая cookie-авторизация для React и Angular (один домен/порт => одна кука)
builder.Services.AddAuthentication(CookieAuthenticationDefaults.AuthenticationScheme)
    .AddCookie(options =>
    {
        options.Cookie.Name = "SharedAuth";
        options.Cookie.Path = "/";            // кука видна и для /, и для /angular
        options.Cookie.HttpOnly = true;
        options.Cookie.SameSite = SameSiteMode.Lax;
        // Для API возвращаем 401/403, а не редирект на страницу логина
        options.Events.OnRedirectToLogin = ctx => { ctx.Response.StatusCode = 401; return Task.CompletedTask; };
        options.Events.OnRedirectToAccessDenied = ctx => { ctx.Response.StatusCode = 403; return Task.CompletedTask; };
    });
builder.Services.AddAuthorization();

var app = builder.Build();

app.UseHttpsRedirection();
app.UseDefaultFiles();
app.UseStaticFiles();   // раздача wwwroot (там React в корне и Angular в /angular)

app.UseRouting();
app.UseAuthentication();
app.UseAuthorization();

// API (общий для обоих фронтендов)
app.MapControllers();

// --- ANGULAR: всё под /angular (кроме реальных файлов) ---
app.MapFallbackToFile("/angular/{*path:nonfile}", "angular/index.html");

// --- REACT: всё остальное (кроме /api и файлов) ---
app.MapFallbackToFile("{*path:nonfile}", "index.html");

app.Run();
