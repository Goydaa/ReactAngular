using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace HybridApp.Server.Controllers;

[ApiController]
[Route("api/[controller]")]
public class HelloController : ControllerBase
{
    [HttpGet] // открытый эндпоинт
    public IActionResult Get() => Ok(new { message = "Привет из ASP.NET Core API", time = DateTime.Now });

    [Authorize] [HttpGet("secret")] // только для вошедших
    public IActionResult Secret() => Ok(new { message = $"Секрет для {User.Identity!.Name}" });
}
