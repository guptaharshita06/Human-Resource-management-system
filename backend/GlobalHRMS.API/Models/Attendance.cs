using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace GlobalHRMS.API.Models
{
    public class Attendance
    {
        [Key]
        public int Id { get; set; }

        [Required]
        public int EmployeeId { get; set; }

        [ForeignKey("EmployeeId")]
        public Employee? Employee { get; set; }

        public DateTime Date { get; set; } = DateTime.UtcNow.Date;

        public TimeSpan? CheckIn { get; set; }

        public TimeSpan? CheckOut { get; set; }

        // Present / Absent / Late / Half Day
        public string Status { get; set; } = "Present";

        public string? Notes { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}