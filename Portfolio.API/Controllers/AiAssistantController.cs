using Microsoft.AspNetCore.Mvc;

namespace Portfolio.API.Controllers;

public class ChatRequest
{
    public string Message { get; set; } = string.Empty;
}

public class ChatResponse
{
    public string Answer { get; set; } = string.Empty;
    public List<string> Suggestions { get; set; } = new();
}

[ApiController]
[Route("api/assistant")]
public class AiAssistantController : ControllerBase
{
    [HttpPost("chat")]
    public IActionResult Chat([FromBody] ChatRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Message))
        {
            return BadRequest(new { message = "Query message cannot be empty." });
        }

        var query = request.Message.Trim().ToLowerInvariant();
        var response = GenerateAssistantResponse(query);

        return Ok(response);
    }

    private static ChatResponse GenerateAssistantResponse(string query)
    {
        if (query.Contains("skill") || query.Contains("tech") || query.Contains("stack") || query.Contains("language"))
        {
            return new ChatResponse
            {
                Answer = "Anwar Mulla is a Full-Stack DotNet & React Developer. His primary backend expertise includes C#, ASP.NET Core 8 Web API, ASP.NET MVC, Razor views, Entity Framework Core, LINQ, SQL Server, and REST APIs. On the frontend, he specializes in React 18, Angular, JavaScript (ES6+), HTML5, CSS3, Tailwind/Bootstrap, and responsive UI design.",
                Suggestions = new List<string> { "Show featured projects", "Tell me about his experience", "How to contact Anwar?" }
            };
        }
        else if (query.Contains("project") || query.Contains("portfolio") || query.Contains("work") || query.Contains("built"))
        {
            return new ChatResponse
            {
                Answer = "Anwar has built high-impact full-stack applications:\n1. Weather Forecast Application (React.js + REST API integration)\n2. QR & Bar Code Generator (ASP.NET MVC + QRCoder + SQL Server)\n3. Full Stack Portfolio Website (ASP.NET Core 8 Web API + React 18 SPA + custom CSS design system)",
                Suggestions = new List<string> { "What are his C# skills?", "Is he open to full-time roles?", "Download resume" }
            };
        }
        else if (query.Contains("experience") || query.Contains("job") || query.Contains("background") || query.Contains("role"))
        {
            return new ChatResponse
            {
                Answer = "Anwar has hands-on experience in full-stack web application development, building scalable C# backend Web APIs, designing database models in SQL Server, and crafting reactive frontend user interfaces in React.js.",
                Suggestions = new List<string> { "What technical skills does he have?", "How can I hire him?", "What is his location?" }
            };
        }
        else if (query.Contains("contact") || query.Contains("hire") || query.Contains("email") || query.Contains("phone") || query.Contains("reach"))
        {
            return new ChatResponse
            {
                Answer = "You can reach Anwar directly:\n📧 Email: anwarmulla1717@gmail.com\n📞 Phone: +91 8971987220\n📍 Location: Pune, Maharashtra, India\nOr fill out the interactive contact form on this page!",
                Suggestions = new List<string> { "Tell me about his projects", "View code quality showcase", "Is he open to remote work?" }
            };
        }
        else if (query.Contains("education") || query.Contains("degree") || query.Contains("college") || query.Contains("study"))
        {
            return new ChatResponse
            {
                Answer = "Anwar holds a Bachelor's Degree in Computer Science / Information Technology, with focused coursework in Data Structures, Software Engineering, Object-Oriented Programming, and Web Development.",
                Suggestions = new List<string> { "What are his main tech skills?", "Show project details", "Get contact info" }
            };
        }
        else
        {
            return new ChatResponse
            {
                Answer = "Hello! I am Anwar's AI Portfolio Assistant. You can ask me about his C# & React technical skills, featured projects, career background, or how to contact him for work opportunities.",
                Suggestions = new List<string> { "What are his core skills?", "Tell me about his projects", "How to contact Anwar?" }
            };
        }
    }
}
