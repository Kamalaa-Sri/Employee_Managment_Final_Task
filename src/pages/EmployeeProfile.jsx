
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getEmployeeById, getImageUrl } from '../services/api';

function EmployeeProfile() {
    const navigate = useNavigate();

    const employeeId = sessionStorage.getItem('employeeId');

    const [employee, setEmployee] = useState(null);
    const [error, setError] = useState('');

    useEffect(() => {
        const loadProfile = async () => {
            try {
                const data = await getEmployeeById(employeeId);
                setEmployee(data);
            } catch (err) {
                setError(err.message);
            }
        };

        if (employeeId) {
            loadProfile();
        } else {
            setError('Employee ID not found. Please login again.');
        }
    }, [employeeId]);

    return (
        <div className="dashboard-container">
            <header className="dashboard-header">
                <h2>Employee Management System</h2>

                <button onClick={() => navigate('/employee-home')}>
                    Back
                </button>
            </header>

            <div className="profile-card">
                <h1>My Profile</h1>

                {error && <p className="error">{error}</p>}

                {employee && (
                    <>
                        {employee.profileImagePath && (
                            <img
                                src={getImageUrl(employee.profileImagePath)}
                                alt={employee.name}
                                className="profile-image"
                            />
                        )}

                        <h2>{employee.name}</h2>

                        <div className="profile-details">
                            <p>
                                <strong>Employee ID:</strong> {employee.employeeId}
                            </p>

                            <p>
                                <strong>Phone Number:</strong> {employee.phoneNumber}
                            </p>

                            <p>
                                <strong>Department:</strong> {employee.department}
                            </p>

                            <p>
                                <strong>Designation:</strong> {employee.designation}
                            </p>

                            <p>
                                <strong>Gender:</strong> {employee.gender}
                            </p>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}

export default EmployeeProfile;
