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
    [Authorize]  // JWT token required for all endpoints
    public class EmployeeController : ControllerBase
    {
        private readonly AppDbContext _context;

        public EmployeeController(AppDbContext context)
        {
            _context = context;
        }

        // GET /api/Employee — get all employees
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var employees = await _context.Employees
                .Select(e => new EmployeeResponseDto
                {
                    Id = e.Id,
                    FullName = e.FullName,
                    Email = e.Email,
                    Phone = e.Phone,
                    Department = e.Department,
                    Designation = e.Designation,
                    Role = e.Role,
                    Status = e.Status,
                    DateOfJoining = e.DateOfJoining
                }).ToListAsync();

            return Ok(employees);
        }

        // GET /api/Employee/5 — get one employee by ID
        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var emp = await _context.Employees.FindAsync(id);
            if (emp == null) return NotFound("Employee not found");

            return Ok(new EmployeeResponseDto
            {
                Id = emp.Id,
                FullName = emp.FullName,
                Email = emp.Email,
                Phone = emp.Phone,
                Department = emp.Department,
                Designation = emp.Designation,
                Role = emp.Role,
                Status = emp.Status,
                DateOfJoining = emp.DateOfJoining
            });
        }

        // POST /api/Employee — create new employee (HR/Admin only)
        [HttpPost]
        [Authorize(Roles = "Admin,HR")]
        public async Task<IActionResult> Create(CreateEmployeeDto dto)
        {
            var exists = await _context.Employees
                .AnyAsync(e => e.Email == dto.Email);
            if (exists)
                return BadRequest("An employee with this email already exists.");

            var employee = new Employee
            {
                FullName = dto.FullName,
                Email = dto.Email,
                Phone = dto.Phone,
                Department = dto.Department,
                Designation = dto.Designation,
                Role = dto.Role,
                DateOfJoining = dto.DateOfJoining
            };

            _context.Employees.Add(employee);
            await _context.SaveChangesAsync();
            return Ok(new { message = "Employee created", id = employee.Id });
        }

        // PUT /api/Employee/5 — update employee
        [HttpPut("{id}")]
        [Authorize(Roles = "Admin,HR")]
        public async Task<IActionResult> Update(int id, UpdateEmployeeDto dto)
        {
            var emp = await _context.Employees.FindAsync(id);
            if (emp == null) return NotFound("Employee not found");

            emp.FullName = dto.FullName;
            emp.Phone = dto.Phone;
            emp.Department = dto.Department;
            emp.Designation = dto.Designation;
            emp.Status = dto.Status;

            await _context.SaveChangesAsync();
            return Ok(new { message = "Employee updated" });
        }

        // DELETE /api/Employee/5 — delete (Admin only)
        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> Delete(int id)
        {
            var emp = await _context.Employees.FindAsync(id);
            if (emp == null) return NotFound("Employee not found");

            _context.Employees.Remove(emp);
            await _context.SaveChangesAsync();
            return Ok(new { message = "Employee deleted" });
        }
    }
}