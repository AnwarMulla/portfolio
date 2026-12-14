using Microsoft.AspNetCore.Mvc;

namespace Portfolio.API.Controllers;

public class SkillCategoryDto
{
    public string Category { get; set; } = string.Empty;
    public List<SkillItemDto> Skills { get; set; } = new();
}

public class SkillItemDto
{
    public string Name { get; set; } = string.Empty;
    public int Level { get; set; }
    public string Experience { get; set; } = string.Empty;
}

[ApiController]
[Route("api/[controller]")]
public class SkillsController : ControllerBase
{
    private static readonly List<SkillCategoryDto> SkillCategories = new()
    {
        new SkillCategoryDto
        {
            Category = "Full Stack .NET",
            Skills = new List<SkillItemDto>
            {
                new() { Name = "C# / .NET 8", Level = 88, Experience = "OOP, async/await, LINQ, generics, SOLID principles and clean service boundaries" },
                new() { Name = "ASP.NET Core Web API", Level = 86, Experience = "REST controllers, middleware, dependency injection, action filters, DTO mapping" },
                new() { Name = "ASP.NET MVC", Level = 82, Experience = "Controllers, areas, routing, model binding, validation, action filters" },
                new() { Name = "Razor Views & Layouts", Level = 80, Experience = "Strongly typed views, layouts, partials, sections, HTML helpers" },
                new() { Name = "Entity Framework Core", Level = 78, Experience = "Code-first models, relationships, migrations, query performance tuning" },
                new() { Name = "LINQ & ADO.NET", Level = 78, Experience = "Query syntax, projections, deferred execution, parameterised data access" },
                new() { Name = "SQL Server (T-SQL)", Level = 82, Experience = "Joins, stored procedures, indexing, transactions, schema design" },
                new() { Name = "REST API Design", Level = 85, Experience = "HTTP verbs, status codes, Swagger/OpenAPI, predictable JSON payloads" },
            }
        },
        new SkillCategoryDto
        {
            Category = "Frontend",
            Skills = new List<SkillItemDto>
            {
                new() { Name = "React.js", Level = 80, Experience = "Hooks, component lifecycles, state management, SPA routing" },
                new() { Name = "Angular", Level = 75, Experience = "Components, services, routing, RxJS observables, reactive forms, HTTP integration" },
                new() { Name = "JavaScript (ES6+)", Level = 85, Experience = "Async/await, promises, array methods, DOM manipulation, ES modules" },
                new() { Name = "HTML5 & CSS3", Level = 90, Experience = "Flexbox, CSS Grid, responsive layouts, design tokens and accessible motion" },
                new() { Name = "Bootstrap & Tailwind", Level = 80, Experience = "Responsive layout components, custom utility styling" },
            }
        },
        new SkillCategoryDto
        {
            Category = "Tools & Workflow",
            Skills = new List<SkillItemDto>
            {
                new() { Name = "Git & GitHub", Level = 85, Experience = "Branching, PR reviews, version management, commit hygiene" },
                new() { Name = "Visual Studio / VS Code", Level = 90, Experience = "IDE debugging, extensions, hot reload, CLI workflows" },
                new() { Name = "Postman & Swagger", Level = 85, Experience = "API testing, environment variables, collection runner" },
                new() { Name = "TortoiseSVN", Level = 75, Experience = "Legacy repository checkouts, conflict resolution, release tags" },
            }
        }
    };

    [HttpGet]
    public IActionResult GetSkills([FromQuery] string? domain)
    {
        if (string.IsNullOrWhiteSpace(domain) || domain.Equals("All", StringComparison.OrdinalIgnoreCase))
        {
            return Ok(SkillCategories);
        }

        var match = SkillCategories.Where(c => c.Category.Equals(domain, StringComparison.OrdinalIgnoreCase)).ToList();
        return Ok(match);
    }
}
