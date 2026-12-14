using Microsoft.AspNetCore.Mvc;
using System.Diagnostics;

namespace Portfolio.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class SystemHealthController : ControllerBase
{
    private static readonly DateTime StartTime = DateTime.UtcNow;

    [HttpGet("/api/health")]
    public IActionResult GetHealth()
    {
        var uptime = DateTime.UtcNow - StartTime;
        var process = Process.GetCurrentProcess();

        return Ok(new
        {
            status = "Healthy",
            environment = Environment.GetEnvironmentVariable("ASPNETCORE_ENVIRONMENT") ?? "Production",
            framework = ".NET " + Environment.Version.ToString(),
            os = Environment.OSVersion.ToString(),
            uptime = $"{uptime.Days}d {uptime.Hours}h {uptime.Minutes}m {uptime.Seconds}s",
            serverTimeUtc = DateTime.UtcNow,
            workingSetMemoryMb = Math.Round(process.WorkingSet64 / (1024.0 * 1024.0), 2)
        });
    }

    [HttpGet("/api/metrics")]
    public IActionResult GetMetrics()
    {
        return Ok(new
        {
            apiName = "Portfolio.API ASP.NET Core Web API",
            totalEndpoints = 12,
            activeServices = new[] { "ContactService", "ProjectsService", "SkillsService", "AiAssistantService", "HealthService" },
            supportedFormats = new[] { "application/json", "text/plain" },
            version = "2.0.0-fullstack"
        });
    }
}
