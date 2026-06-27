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
    public class LeaveController : ControllerBase
    {
        private readonly AppDbContext _context;
        public LeaveController(AppDbContext context) { _context = context; }

        // POST /api/Leave/apply
        [HttpPost("apply")]
        public async Task<IActionResult> Apply(ApplyLeaveDto dto)
        {
            var leave = new Leave
            {
                EmployeeId = dto.EmployeeId,
                LeaveType = dto.LeaveType,
                FromDate = dto.FromDate,
                ToDate = dto.ToDate,
                Reason = dto.Reason
            };
            _context.Leaves.Add(leave);
            await _context.SaveChangesAsync();
            return Ok(new { message = "Leave apply ho gaya", id = leave.Id });
        }

        // GET /api/Leave/employee/5
        [HttpGet("employee/{employeeId}")]
        public async Task<IActionResult> GetByEmployee(int employeeId)
        {
            var leaves = await _context.Leaves
                .Include(l => l.Employee)
                .Where(l => l.EmployeeId == employeeId)
                .OrderByDescending(l => l.AppliedAt)
                .Select(l => new LeaveResponseDto
                {
                    Id = l.Id,
                    EmployeeId = l.EmployeeId,
                    EmployeeName = l.Employee!.FullName,
                    LeaveType = l.LeaveType,
                    FromDate = l.FromDate,
                    ToDate = l.ToDate,
                    Reason = l.Reason,
                    Status = l.Status,
                    ManagerComment = l.ManagerComment,
                    AppliedAt = l.AppliedAt
                }).ToListAsync();
            return Ok(leaves);
        }

        // GET /api/Leave/all
        [HttpGet("all")]
        [Authorize(Roles = "Admin,HR,Manager")]
        public async Task<IActionResult> GetAll()
        {
            var leaves = await _context.Leaves
                .Include(l => l.Employee)
                .OrderByDescending(l => l.AppliedAt)
                .Select(l => new LeaveResponseDto
                {
                    Id = l.Id,
                    EmployeeId = l.EmployeeId,
                    EmployeeName = l.Employee!.FullName,
                    LeaveType = l.LeaveType,
                    FromDate = l.FromDate,
                    ToDate = l.ToDate,
                    Reason = l.Reason,
                    Status = l.Status,
                    ManagerComment = l.ManagerComment,
                    AppliedAt = l.AppliedAt
                }).ToListAsync();
            return Ok(leaves);
        }

        // PUT /api/Leave/5/status
        [HttpPut("{id}/status")]
        [Authorize(Roles = "Admin,HR,Manager")]
        public async Task<IActionResult> UpdateStatus(int id, UpdateLeaveStatusDto dto)
        {
            var leave = await _context.Leaves.FindAsync(id);
            if (leave == null) return NotFound("Leave nahi mila");
            leave.Status = dto.Status;
            leave.ManagerComment = dto.ManagerComment;
            await _context.SaveChangesAsync();
            return Ok(new { message = "Status update ho gaya" });
        }
    }
}