
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { employeeLogin } from '../services/api';

function EmployeeLogin() {
    const navigate = useNavigate();

    const [name, setName] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');

        try {
            setLoading(true);

            const data = await employeeLogin(name, password);

            sessionStorage.setItem('userRole', data.role);
            sessionStorage.setItem('userName', data.name);
            sessionStorage.setItem('employeeId', data.employeeId);

            navigate('/employee-home');
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <h1>Employee Management System</h1>
                <h2>Employee Login</h2>
                <p>Welcome! Please login to continue.</p>

                <form onSubmit={handleLogin}>
                    <label>Employee Name</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter employee name"
                        required
                    />

                    <label>Password</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter password"
                        required
                    />

                    {error && <p className="error">{error}</p>}

                    <button type="submit" disabled={loading}>
                        {loading ? 'Logging in...' : 'Login'}
                    </button>
                </form>

                <Link to="/" className="back-link">Back to Home</Link>
            </div>
        </div>
    );
}

export default EmployeeLogin;
