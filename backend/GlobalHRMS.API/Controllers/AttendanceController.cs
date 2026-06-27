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
    public class AttendanceController : ControllerBase
    {
        private readonly AppDbContext _context;

        public AttendanceController(AppDbContext context)
        {
            _context = context;
        }

        // POST /api/Attendance/checkin
        [HttpPost("checkin")]
        public async Task<IActionResult> CheckIn(CheckInDto dto)
        {
            var today = DateTime.UtcNow.Date;

            var already = await _context.Attendances
                .AnyAsync(a => a.EmployeeId == dto.EmployeeId && a.Date == today);

            if (already)
                return BadRequest("Aaj ke liye already check-in ho chuka hai.");

            var attendance = new Attendance
            {
                EmployeeId = dto.EmployeeId,
                Date = today,
                CheckIn = DateTime.UtcNow.TimeOfDay,
                Status = "Present",
                Notes = dto.Notes
            };

            _context.Attendances.Add(attendance);
            await _context.SaveChangesAsync();
            return Ok(new { message = "Check-in successful", time = attendance.CheckIn });
        }

        // POST /api/Attendance/checkout
        [HttpPost("checkout")]
        public async Task<IActionResult> CheckOut(CheckOutDto dto)
        {
            var today = DateTime.UtcNow.Date;

            var attendance = await _context.Attendances
                .FirstOrDefaultAsync(a => a.EmployeeId == dto.EmployeeId && a.Date == today);

            if (attendance == null)
                return BadRequest("Pehle check-in karo.");

            if (attendance.CheckOut != null)
                return BadRequest("Aaj ke liye already check-out ho chuka hai.");

            attendance.CheckOut = DateTime.UtcNow.TimeOfDay;
            await _context.SaveChangesAsync();
            return Ok(new { message = "Check-out successful", time = attendance.CheckOut });
        }

        // GET /api/Attendance/employee/5
        [HttpGet("employee/{employeeId}")]
        public async Task<IActionResult> GetByEmployee(int employeeId)
        {
            var records = await _context.Attendances
                .Include(a => a.Employee)
                .Where(a => a.EmployeeId == employeeId)
                .OrderByDescending(a => a.Date)
                .Select(a => new AttendanceResponseDto
                {
                    Id = a.Id,
                    EmployeeId = a.EmployeeId,
                    EmployeeName = a.Employee!.FullName,
                    Date = a.Date,
                    CheckIn = a.CheckIn,
                    CheckOut = a.CheckOut,
                    Status = a.Status,
                    Notes = a.Notes
                }).ToListAsync();

            return Ok(records);
        }

        // GET /api/Attendance/today
        [HttpGet("today")]
        [Authorize(Roles = "Admin,HR")]
        public async Task<IActionResult> GetToday()
        {
            var today = DateTime.UtcNow.Date;

            var records = await _context.Attendances
                .Include(a => a.Employee)
                .Where(a => a.Date == today)
                .Select(a => new AttendanceResponseDto
                {
                    Id = a.Id,
                    EmployeeId = a.EmployeeId,
                    EmployeeName = a.Employee!.FullName,
                    Date = a.Date,
                    CheckIn = a.CheckIn,
                    CheckOut = a.CheckOut,
                    Status = a.Status,
                    Notes = a.Notes
                }).ToListAsync();

            return Ok(records);
        }

        // GET /api/Attendance/all
        [HttpGet("all")]
        [Authorize(Roles = "Admin,HR")]
        public async Task<IActionResult> GetAll()
        {
            var records = await _context.Attendances
                .Include(a => a.Employee)
                .OrderByDescending(a => a.Date)
                .Select(a => new AttendanceResponseDto
                {
                    Id = a.Id,
                    EmployeeId = a.EmployeeId,
                    EmployeeName = a.Employee!.FullName,
                    Date = a.Date,
                    CheckIn = a.CheckIn,
                    CheckOut = a.CheckOut,
                    Status = a.Status,
                    Notes = a.Notes
                }).ToListAsync();

            return Ok(records);
        }
    }
}