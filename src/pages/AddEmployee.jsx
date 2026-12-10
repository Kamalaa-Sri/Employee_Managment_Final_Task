
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addEmployee } from '../services/api';

function AddEmployee() {
    const navigate = useNavigate();

    const [employee, setEmployee] = useState({
        name: '',
        phoneNumber: '',
        department: '',
        designation: '',
        gender: '',
        password: ''
    });

    const [profileImage, setProfileImage] = useState(null);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setEmployee({
            ...employee,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');

        if (!/^\d{10}$/.test(employee.phoneNumber)) {
            setError('Enter a valid 10-digit phone number.');
            return;
        }

        try {
            setLoading(true);

            await addEmployee(employee, profileImage);

            setMessage('Employee added successfully!');

            setEmployee({
                name: '',
                phoneNumber: '',
                department: '',
                designation: '',
                gender: '',
                password: ''
            });

            setProfileImage(null);
            e.target.reset();
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-container">
            <div className="login-card large-card">
                <h1>Employee Management System</h1>
                <h2>Add Employee</h2>
                <p>Enter employee information.</p>

                <form onSubmit={handleSubmit}>
                    <label>Employee Name</label>
                    <input
                        name="name"
                        value={employee.name}
                        onChange={handleChange}
                        required
                    />

                    <label>Phone Number</label>
                    <input
                        name="phoneNumber"
                        type="tel"
                        value={employee.phoneNumber}
                        onChange={handleChange}
                        required
                    />

                    <label>Department</label>
                    <input
                        name="department"
                        value={employee.department}
                        onChange={handleChange}
                        required
                    />

                    <label>Designation</label>
                    <input
                        name="designation"
                        value={employee.designation}
                        onChange={handleChange}
                        required
                    />

                    <label>Gender</label>
                    <select
                        name="gender"
                        value={employee.gender}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                    </select>

                    <label>Assign Password</label>
                    <input
                        name="password"
                        type="password"
                        value={employee.password}
                        onChange={handleChange}
                        required
                    />

                    <label>Profile Picture</label>
                    <input
                        type="file"
                        accept=".jpg,.jpeg,.png"
                        onChange={(e) =>
                            setProfileImage(e.target.files[0] || null)
                        }
                    />

                    {message && <p className="success">{message}</p>}
                    {error && <p className="error">{error}</p>}

                    <button type="submit" disabled={loading}>
                        {loading ? 'Adding...' : 'Add Employee'}
                    </button>

                    <button
                        type="button"
                        className="secondary-button"
                        onClick={() => navigate('/admin-dashboard')}
                    >
                        Back to Dashboard
                    </button>
                </form>
            </div>
        </div>
    );
}

export default AddEmployee;
