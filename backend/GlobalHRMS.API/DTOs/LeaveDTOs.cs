namespace GlobalHRMS.API.DTOs
{
    public class ApplyLeaveDto
    {
        public int EmployeeId { get; set; }
        public string LeaveType { get; set; } = "Casual";
        public DateTime FromDate { get; set; }
        public DateTime ToDate { get; set; }
        public string Reason { get; set; } = string.Empty;
    }

    public class UpdateLeaveStatusDto
    {
        public string Status { get; set; } = string.Empty;
        public string? ManagerComment { get; set; }
    }

    public class LeaveResponseDto
    {
        public int Id { get; set; }
        public int EmployeeId { get; set; }
        public string EmployeeName { get; set; } = string.Empty;
        public string LeaveType { get; set; } = string.Empty;
        public DateTime FromDate { get; set; }
        public DateTime ToDate { get; set; }
        public string Reason { get; set; } = string.Empty;
        public string Status { get; set; } = string.Empty;
        public string? ManagerComment { get; set; }
        public DateTime AppliedAt { get; set; }
    }
}