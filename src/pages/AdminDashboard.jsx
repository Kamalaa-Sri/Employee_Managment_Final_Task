
import { useNavigate } from 'react-router-dom';

function AdminDashboard() {
    const navigate = useNavigate();
    const adminName = sessionStorage.getItem('userName') || 'Admin';

    const handleLogout = () => {
        sessionStorage.clear();
        navigate('/');
    };

    return (
        <div className="dashboard-container">
            <header className="dashboard-header">
                <h2>Employee Management System</h2>
                <button onClick={handleLogout}>Logout</button>
            </header>

            <div className="dashboard-content">
                <h1>Admin Dashboard</h1>
                <p>Welcome, {adminName}!</p>

                <div className="dashboard-cards">
                    <div className="dashboard-card">
                        <h2>Add Employee</h2>
                        <p>Register a new employee.</p>
                        <button onClick={() => navigate('/add-employee')}>
                            Add Employee
                        </button>
                    </div>

                    <div className="dashboard-card">
                        <h2>View Employees</h2>
                        <p>View registered employees.</p>
                        <button onClick={() => navigate('/view-employees')}>
                            View Employees
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AdminDashboard;
