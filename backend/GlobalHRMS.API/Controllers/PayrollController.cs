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
    public class PayrollController : ControllerBase
    {
        private readonly AppDbContext _context;
        public PayrollController(AppDbContext context) { _context = context; }

        // POST /api/Payroll
        [HttpPost]
        [Authorize(Roles = "Admin,HR")]
        public async Task<IActionResult> Create(CreatePayrollDto dto)
        {
            var net = dto.BasicSalary + dto.HRA + dto.Allowances - dto.Deductions;
            var payroll = new Payroll
            {
                EmployeeId = dto.EmployeeId,
                Month = dto.Month,
                BasicSalary = dto.BasicSalary,
                HRA = dto.HRA,
                Allowances = dto.Allowances,
                Deductions = dto.Deductions,
                NetSalary = net
            };
            _context.Payrolls.Add(payroll);
            await _context.SaveChangesAsync();
            return Ok(new { message = "Payroll created", id = payroll.Id });
        }

        // GET /api/Payroll/employee/5
        [HttpGet("employee/{employeeId}")]
        public async Task<IActionResult> GetByEmployee(int employeeId)
        {
            var payrolls = await _context.Payrolls
                .Include(p => p.Employee)
                .Where(p => p.EmployeeId == employeeId)
                .OrderByDescending(p => p.CreatedAt)
                .Select(p => new PayrollResponseDto
                {
                    Id = p.Id,
                    EmployeeId = p.EmployeeId,
                    EmployeeName = p.Employee!.FullName,
                    Month = p.Month,
                    BasicSalary = p.BasicSalary,
                    HRA = p.HRA,
                    Allowances = p.Allowances,
                    Deductions = p.Deductions,
                    NetSalary = p.NetSalary,
                    Status = p.Status,
                    CreatedAt = p.CreatedAt
                }).ToListAsync();
            return Ok(payrolls);
        }

        // GET /api/Payroll/all
        [HttpGet("all")]
        [Authorize(Roles = "Admin,HR")]
        public async Task<IActionResult> GetAll()
        {
            var payrolls = await _context.Payrolls
                .Include(p => p.Employee)
                .OrderByDescending(p => p.CreatedAt)
                .Select(p => new PayrollResponseDto
                {
                    Id = p.Id,
                    EmployeeId = p.EmployeeId,
                    EmployeeName = p.Employee!.FullName,
                    Month = p.Month,
                    BasicSalary = p.BasicSalary,
                    HRA = p.HRA,
                    Allowances = p.Allowances,
                    Deductions = p.Deductions,
                    NetSalary = p.NetSalary,
                    Status = p.Status,
                    CreatedAt = p.CreatedAt
                }).ToListAsync();
            return Ok(payrolls);
        }

        // PUT /api/Payroll/5/paid
        [HttpPut("{id}/paid")]
        [Authorize(Roles = "Admin,HR")]
        public async Task<IActionResult> MarkPaid(int id)
        {
            var payroll = await _context.Payrolls.FindAsync(id);
            if (payroll == null) return NotFound();
            payroll.Status = "Paid";
            await _context.SaveChangesAsync();
            return Ok(new { message = "Payroll marked as paid" });
        }
    }
}