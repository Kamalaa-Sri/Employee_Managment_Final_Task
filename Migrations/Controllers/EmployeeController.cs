
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using EmployeeManagementAPIMain.Data;
using EmployeeManagementAPIMain.Models;

namespace EmployeeManagementAPIMain.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class EmployeeController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public EmployeeController(ApplicationDbContext context)
        {
            _context = context;
        }

        // Get all employees
        [HttpGet]
        public async Task<IActionResult> GetEmployees()
        {
            var employees = await _context.Employees.ToListAsync();

            return Ok(employees);
        }

        // Get employee by ID
        [HttpGet("{id}")]
        public async Task<IActionResult> GetEmployee(int id)
        {
            var employee = await _context.Employees.FindAsync(id);

            if (employee == null)
            {
                return NotFound("Employee not found");
            }

            return Ok(employee);
        }

        // Add new employee
        [HttpPost]
        public async Task<IActionResult> AddEmployee(
            [FromForm] Employee employee,
            IFormFile? profileImage)
        {
            if (profileImage != null)
            {
                var allowedExtensions = new[] { ".jpg", ".jpeg", ".png" };
                var extension = Path.GetExtension(profileImage.FileName).ToLowerInvariant();

                if (!allowedExtensions.Contains(extension))
                {
                    return BadRequest("Only JPG, JPEG and PNG images are allowed.");
                }

                if (profileImage.Length > 5 * 1024 * 1024)
                {
                    return BadRequest("Image size must not exceed 5 MB.");
                }

                var folderPath = Path.Combine(
                    Directory.GetCurrentDirectory(),
                    "wwwroot",
                    "uploads");

                Directory.CreateDirectory(folderPath);

                var fileName = Guid.NewGuid().ToString() + extension;

                var filePath = Path.Combine(folderPath, fileName);

                using (var stream = new FileStream(filePath, FileMode.Create))
                {
                    await profileImage.CopyToAsync(stream);
                }

                employee.ProfileImagePath = "/uploads/" + fileName;
            }

            _context.Employees.Add(employee);

            await _context.SaveChangesAsync();

            return Ok(new
            {
                message = "Employee added successfully",
                employee
            });
        }
    }
}
