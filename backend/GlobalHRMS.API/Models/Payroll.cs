using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace GlobalHRMS.API.Models
{
    public class Payroll
    {
        [Key]
        public int Id { get; set; }

        [Required]
        public int EmployeeId { get; set; }

        [ForeignKey("EmployeeId")]
        public Employee? Employee { get; set; }

        public string Month { get; set; } = string.Empty; // e.g. "June 2025"

        public decimal BasicSalary { get; set; }

        public decimal HRA { get; set; }

        public decimal Allowances { get; set; }

        public decimal Deductions { get; set; }

        public decimal NetSalary { get; set; }

        public string Status { get; set; } = "Pending"; // Pending / Paid

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}