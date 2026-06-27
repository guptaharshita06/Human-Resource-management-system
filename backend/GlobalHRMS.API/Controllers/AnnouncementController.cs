using GlobalHRMS.API.Data;
using GlobalHRMS.API.DTOs;
using GlobalHRMS.API.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace GlobalHRMS.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class AnnouncementController : ControllerBase
    {
        private readonly AppDbContext _context;
        public AnnouncementController(AppDbContext context) { _context = context; }

        // GET /api/Announcement
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var list = await _context.Announcements
                .OrderByDescending(a => a.CreatedAt)
                .Select(a => new AnnouncementResponseDto
                {
                    Id = a.Id,
                    Title = a.Title,
                    Content = a.Content,
                    Category = a.Category,
                    CreatedBy = a.CreatedBy,
                    CreatedAt = a.CreatedAt
                }).ToListAsync();
            return Ok(list);
        }

        // POST /api/Announcement
        [HttpPost]
        [Authorize(Roles = "Admin,HR")]
        public async Task<IActionResult> Create(CreateAnnouncementDto dto)
        {
            var announcement = new Announcement
            {
                Title = dto.Title,
                Content = dto.Content,
                Category = dto.Category,
                CreatedBy = dto.CreatedBy
            };
            _context.Announcements.Add(announcement);
            await _context.SaveChangesAsync();
            return Ok(new { message = "Announcement create ho gaya", id = announcement.Id });
        }

        // DELETE /api/Announcement/5
        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin,HR")]
        public async Task<IActionResult> Delete(int id)
        {
            var a = await _context.Announcements.FindAsync(id);
            if (a == null) return NotFound();
            _context.Announcements.Remove(a);
            await _context.SaveChangesAsync();
            return Ok(new { message = "Deleted" });
        }
    }
}