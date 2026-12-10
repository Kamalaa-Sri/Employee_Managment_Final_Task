
import { useNavigate } from 'react-router-dom';

function EmployeeHome() {
    const navigate = useNavigate();
    const employeeName = sessionStorage.getItem('userName') || 'Employee';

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

            <div className="employee-home-content">
                <h1>Welcome, {employeeName}!</h1>

                <p>Welcome to your employee portal.</p>

                <button onClick={() => navigate('/employee-profile')}>
                    View My Profile
                </button>
            </div>
        </div>
    );
}

export default EmployeeHome;
