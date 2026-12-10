
using Microsoft.EntityFrameworkCore;
using EmployeeManagementAPIMain.Models;

namespace EmployeeManagementAPIMain.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options)
        {
        }

        public DbSet<Employee> Employees { get; set; }
    }
}
