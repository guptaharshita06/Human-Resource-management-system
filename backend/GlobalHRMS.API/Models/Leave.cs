using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace GlobalHRMS.API.Models
{
    public class Leave
    {
        [Key]
        public int Id { get; set; }

        [Required]
        public int EmployeeId { get; set; }

        [ForeignKey("EmployeeId")]
        public Employee? Employee { get; set; }

        public string LeaveType { get; set; } = "Casual"; // Casual / Sick / Earned

        public DateTime FromDate { get; set; }

        public DateTime ToDate { get; set; }

        public string Reason { get; set; } = string.Empty;

        // Pending / Approved / Rejected
        public string Status { get; set; } = "Pending";

        public string? ManagerComment { get; set; }

        public DateTime AppliedAt { get; set; } = DateTime.UtcNow;
    }
}