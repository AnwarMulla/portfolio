using Microsoft.AspNetCore.Mvc;
using Portfolio.API.Models;
using System.Text.Json;

namespace Portfolio.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ContactController : ControllerBase
{
    private static readonly List<ContactMessage> _messages = new();
    private static readonly string _filePath = Path.Combine(Directory.GetCurrentDirectory(), "contact_messages.json");
    private readonly ILogger<ContactController> _logger;

    public ContactController(ILogger<ContactController> logger)
    {
        _logger = logger;
        LoadMessagesFromFile();
    }

    private void LoadMessagesFromFile()
    {
        if (_messages.Count == 0 && System.IO.File.Exists(_filePath))
        {
            try
            {
                var json = System.IO.File.ReadAllText(_filePath);
                var loaded = JsonSerializer.Deserialize<List<ContactMessage>>(json);
                if (loaded != null)
                {
                    _messages.AddRange(loaded);
                }
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error reading stored contact messages.");
            }
        }
    }

    [HttpPost]
    public IActionResult SendMessage([FromBody] ContactMessage message)
    {
        if (!ModelState.IsValid)
            return BadRequest(ModelState);

        message.Id = _messages.Count + 1;
        message.SentAt = DateTime.UtcNow;
        _messages.Add(message);

        try
        {
            var json = JsonSerializer.Serialize(_messages, new JsonSerializerOptions { WriteIndented = true });
            System.IO.File.WriteAllText(_filePath, json);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Failed to save message to JSON file.");
        }

        _logger.LogInformation("NEW CONTACT MESSAGE RECEIVED from {Name} ({Email}): {Subject}", message.Name, message.Email, message.Subject);

        return Ok(new
        {
            success = true,
            message = "Thank you for reaching out! Your message has been received.",
            data = new { message.Id, message.Name, message.Email, message.SentAt }
        });
    }

    [HttpGet]
    public IActionResult GetMessages()
    {
        return Ok(_messages);
    }

    [HttpDelete("{id}")]
    public IActionResult DeleteMessage(int id)
    {
        var msg = _messages.FirstOrDefault(m => m.Id == id);
        if (msg == null)
            return NotFound(new { success = false, message = "Message not found." });

        _messages.Remove(msg);
        SaveMessagesToFile();
        return Ok(new { success = true, message = "Message deleted successfully." });
    }

    [HttpDelete]
    public IActionResult ClearAllMessages()
    {
        _messages.Clear();
        SaveMessagesToFile();
        return Ok(new { success = true, message = "All messages cleared." });
    }

    private void SaveMessagesToFile()
    {
        try
        {
            var json = JsonSerializer.Serialize(_messages, new JsonSerializerOptions { WriteIndented = true });
            System.IO.File.WriteAllText(_filePath, json);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Failed to save message to JSON file.");
        }
    }
}

