using Microsoft.AspNetCore.Mvc;

namespace Portfolio.API.Controllers;

public class ProjectDto
{
    public string Id { get; set; } = string.Empty;
    public string Category { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public List<string> Tech { get; set; } = new();
    public List<string> Features { get; set; } = new();
    public string Role { get; set; } = string.Empty;
    public bool HasLiveDemo { get; set; }
}

[ApiController]
[Route("api/[controller]")]
public class ProjectsController : ControllerBase
{
    private static readonly List<ProjectDto> ProjectsList = new()
    {
        new ProjectDto
        {
            Id = "weather",
            Category = "React.js",
            Title = "Weather Forecast Application",
            Description = "A dynamic weather application that allows users to search for current weather conditions in any city using OpenWeather API. Fetches real-time data including temperature, humidity, wind speed, location, and weather conditions.",
            Tech = new List<string> { "React.js", "REST APIs", "HTML5", "CSS3", "JavaScript" },
            Features = new List<string>
            {
                "Real-time weather data fetching via OpenWeather API",
                "Search by any city worldwide with instant UI updates",
                "Detailed parameters: Temperature, humidity, wind speed, pressure",
                "Responsive, modern mobile-first design"
            },
            Role = "Frontend Developer — Designed, built and tested full user interface and REST API integration.",
            HasLiveDemo = true
        },
        new ProjectDto
        {
            Id = "qrcode",
            Category = ".NET / C#",
            Title = "QR & Bar Code Generator",
            Description = "An ASP.NET MVC application focusing on generating QR and Bar codes for various use cases like text encoding, image creation, email, and phone numbers using QRCoder Library.",
            Tech = new List<string> { "C#", "ASP.NET MVC", "SQL Server", "HTML5", "CSS3", "JavaScript" },
            Features = new List<string>
            {
                "Generate QR codes and Barcodes for URLs, Emails, and Phone Numbers",
                "Download generated QR codes as high-res images",
                "Data history saved in SQL Server database",
                "Clean MVC pattern architecture"
            },
            Role = "Dot Net Developer — Implemented controller actions, QR library integration, and SQL queries.",
            HasLiveDemo = true
        },
        new ProjectDto
        {
            Id = "portfolio",
            Category = "Full Stack",
            Title = "Full Stack Portfolio Website",
            Description = "A high-performance personal portfolio platform built with an ASP.NET Core 8 Web API backend and a React + Vite frontend, styled as a warm editorial interface with restrained, natural motion.",
            Tech = new List<string> { "ASP.NET Core 8", "React 18", "Vite", "C#", "REST API", "CSS Design System" },
            Features = new List<string>
            {
                "SPA architecture with ASP.NET Core 8 Web API backend",
                "Editorial design system with scroll-triggered reveals and parallax",
                "Contact form integration with server-side JSON persistence",
                "Interactive API playground, project sandboxes and an AI assistant"
            },
            Role = "Full Stack Developer — Designed and implemented backend Web API endpoints, frontend React components, and custom CSS design system.",
            HasLiveDemo = true
        }
    };

    [HttpGet]
    public IActionResult GetProjects([FromQuery] string? category)
    {
        if (string.IsNullOrWhiteSpace(category) || category.Equals("All", StringComparison.OrdinalIgnoreCase))
        {
            return Ok(ProjectsList);
        }

        var filtered = ProjectsList.Where(p => 
            p.Category.Equals(category, StringComparison.OrdinalIgnoreCase) ||
            p.Tech.Any(t => t.Contains(category, StringComparison.OrdinalIgnoreCase))
        ).ToList();

        return Ok(filtered);
    }

    [HttpGet("{id}")]
    public IActionResult GetProjectById(string id)
    {
        var project = ProjectsList.FirstOrDefault(p => p.Id.Equals(id, StringComparison.OrdinalIgnoreCase));
        if (project == null)
            return NotFound(new { message = $"Project with ID '{id}' was not found." });

        return Ok(project);
    }
}
