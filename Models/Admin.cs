
using System.ComponentModel.DataAnnotations;

namespace EmployeeManagementAPI.Models
{
    public class Admin
    {
        [Key]
        public int AdminId { get; set; }

        [Required]
        public string Name { get; set; }

        [Required]
        public string PasswordHash { get; set; }
    }
}

