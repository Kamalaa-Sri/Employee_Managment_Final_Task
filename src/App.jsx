
import { Routes, Route, Navigate } from 'react-router-dom';

import AdminLogin from './pages/AdminLogin';
import EmployeeLogin from './pages/EmployeeLogin';
import AdminDashboard from './pages/AdminDashboard';
import AddEmployee from './pages/AddEmployee';
import ViewEmployees from './pages/ViewEmployees';
import EmployeeHome from './pages/EmployeeHome';
import EmployeeProfile from './pages/EmployeeProfile';

function Home() {
  return (
    <div className="home-container">
      <div className="welcome-card">
        <h1>Employee Management System</h1>
        <p>Manage your workforce efficiently.</p>

        <div className="home-buttons">
          <a href="/admin-login" className="btn-link">
            Admin Login
          </a>

          <a href="/employee-login" className="btn-link">
            Employee Login
          </a>
        </div>
      </div>
    </div>
  );
}

function RequireRole({ role, children }) {
  const currentRole = sessionStorage.getItem('userRole');

  if (currentRole !== role) {
    return <Navigate to="/" replace />;
  }

  return children;
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/admin-login" element={<AdminLogin />} />
      <Route path="/employee-login" element={<EmployeeLogin />} />

      <Route
        path="/admin-dashboard"
        element={
          <RequireRole role="Admin">
            <AdminDashboard />
          </RequireRole>
        }
      />

      <Route
        path="/add-employee"
        element={
          <RequireRole role="Admin">
            <AddEmployee />
          </RequireRole>
        }
      />

      <Route
        path="/view-employees"
        element={
          <RequireRole role="Admin">
            <ViewEmployees />
          </RequireRole>
        }
      />

      <Route
        path="/employee-home"
        element={
          <RequireRole role="Employee">
            <EmployeeHome />
          </RequireRole>
        }
      />

      <Route
        path="/employee-profile"
        element={
          <RequireRole role="Employee">
            <EmployeeProfile />
          </RequireRole>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
