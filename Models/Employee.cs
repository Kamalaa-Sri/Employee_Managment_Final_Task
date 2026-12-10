
namespace EmployeeManagementAPIMain.Models
{
    public class Employee
    {
        public int EmployeeId { get; set; }

        public string Name { get; set; } = string.Empty;

        public string PhoneNumber { get; set; } = string.Empty;

        public string Department { get; set; } = string.Empty;

        public string Designation { get; set; } = string.Empty;

        public string Gender { get; set; } = string.Empty;

        public string ProfileImagePath { get; set; } = string.Empty;

        public string Password { get; set; } = string.Empty;
    }
}
