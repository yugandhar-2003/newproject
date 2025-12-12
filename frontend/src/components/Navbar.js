// frontend/src/components/Navbar.js
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaHome, FaBook, FaCalendarAlt, FaChartBar, FaSignOutAlt, FaUser } from 'react-icons/fa';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">Campus Booking System</Link>
      </div>

      {user && (
        <>
          <div className="navbar-links">
            <Link to="/">
              <FaHome /> Dashboard
            </Link>
            <Link to="/resources">
              <FaBook /> Resources
            </Link>
            <Link to="/my-bookings">
              <FaCalendarAlt /> My Bookings
            </Link>
            <Link to="/analytics">
              <FaChartBar /> Analytics
            </Link>
          </div>

          <div className="navbar-user">
            <span className="user-info">
              <FaUser /> {user.name} ({user.role})
            </span>
            <button onClick={handleLogout} className="logout-btn">
              <FaSignOutAlt /> Logout
            </button>
          </div>
        </>
      )}
    </nav>
  );
};

export default Navbar;