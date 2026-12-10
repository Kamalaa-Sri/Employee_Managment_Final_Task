
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getEmployees, getImageUrl } from '../services/api';

function ViewEmployees() {
    const navigate = useNavigate();

    const [employees, setEmployees] = useState([]);
    const [error, setError] = useState('');

    useEffect(() => {
        const loadEmployees = async () => {
            try {
                const data = await getEmployees();
                setEmployees(data);
            } catch (err) {
                setError(err.message);
            }
        };

        loadEmployees();
    }, []);

    return (
        <div className="dashboard-container">
            <header className="dashboard-header">
                <h2>Employee Management System</h2>
                <button onClick={() => navigate('/admin-dashboard')}>
                    Dashboard
                </button>
            </header>

            <div className="table-container">
                <h1>Employee Details</h1>

                {error && <p className="error">{error}</p>}

                <div className="table-scroll">
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Photo</th>
                                <th>Name</th>
                                <th>Phone</th>
                                <th>Department</th>
                                <th>Designation</th>
                                <th>Gender</th>
                            </tr>
                        </thead>

                        <tbody>
                            {employees.map((employee) => (
                                <tr key={employee.employeeId}>
                                    <td>{employee.employeeId}</td>
                                    <td>
                                        {employee.profileImagePath ? (
                                            <img
                                                src={getImageUrl(employee.profileImagePath)}
                                                alt={employee.name}
                                                className="employee-thumbnail"
                                            />
                                        ) : (
                                            'No Image'
                                        )}
                                    </td>
                                    <td>{employee.name}</td>
                                    <td>{employee.phoneNumber}</td>
                                    <td>{employee.department}</td>
                                    <td>{employee.designation}</td>
                                    <td>{employee.gender}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {!error && employees.length === 0 && (
                    <p>No employees found.</p>
                )}
            </div>
        </div>
    );
}

export default ViewEmployees;
