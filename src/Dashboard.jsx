
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useState } from 'react';


function Dashboard() {
  const navigate = useNavigate();
  const location = useLocation();

  const user = location.state?.user;

  const handleLogout = () => {
    navigate('/');
  };

  return (
    <div className="min-vh-100 bg-light">

      {/* Navbar */}
      <nav className="navbar navbar-dark bg-primary px-4">
        <span className="navbar-brand">
          My Dashboard
        </span>

        <button
          className="btn btn-light"
          onClick={handleLogout}
        >
          Logout
        </button>
      </nav>

      {/* Dashboard Content */}
      <div className="container mt-5">

        <div className="card shadow p-4">
          <h2 className="text-primary">
            Welcome, {user?.name || 'User'}!
          </h2>

          <p className="text-muted">
            You have successfully logged in.
          </p>
        </div>

        {/* Dashboard Cards */}
        <div className="row mt-4">

          <div className="col-md-4 mb-3">
            <div className="card shadow p-4 text-center">
              <h5>Profile</h5>
              <p>View your profile details.</p>
              <button className="btn btn-primary">
                View Profile
              </button>
            </div>
          </div>

          <div className="col-md-4 mb-3">
            <div className="card shadow p-4 text-center">
              <h5>Settings</h5>
              <p>Manage your account settings.</p>
              <button className="btn btn-primary">
                Settings
              </button>
            </div>
          </div>

          <div className="col-md-4 mb-3">
            <div className="card shadow p-4 text-center">
              <h5>Account</h5>
              <p>View your account information.</p>
              <button className="btn btn-primary">
                Account
              </button>
            </div>
          </div>

        </div>

        <div className="card shadow p-4 mt-3">
          <h5>User Information</h5>
          <p><strong>Name:</strong> {user?.name || 'User'}</p>
          <p><strong>Email:</strong> {user?.email || 'Not available'}</p>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;
