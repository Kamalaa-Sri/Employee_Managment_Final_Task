
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using EmployeeManagementAPIMain.Data;

namespace EmployeeManagementAPIMain.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class LoginController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public LoginController(ApplicationDbContext context)
        {
            _context = context;
        }

        // Admin Login
        [HttpPost("admin")]
        public IActionResult AdminLogin([FromBody] LoginRequest request)
        {
            if (request.Name == "admin" && request.Password == "1234")
            {
                return Ok(new
                {
                    message = "Admin login successful",
                    role = "Admin",
                    name = "admin"
                });
            }

            return Unauthorized(new
            {
                message = "Invalid admin name or password"
            });
        }

        // Employee Login
        [HttpPost("employee")]
        public async Task<IActionResult> EmployeeLogin(
            [FromBody] LoginRequest request)
        {
            var employee = await _context.Employees.FirstOrDefaultAsync(
                e => e.Name == request.Name &&
                     e.Password == request.Password);

            if (employee == null)
            {
                return Unauthorized(new
                {
                    message = "Invalid employee name or password"
                });
            }

            return Ok(new
            {
                message = "Employee login successful",
                role = "Employee",
                employeeId = employee.EmployeeId,
                name = employee.Name
            });
        }
    }

    public class LoginRequest
    {
        public string Name { get; set; } = string.Empty;

        public string Password { get; set; } = string.Empty;
    }
}
