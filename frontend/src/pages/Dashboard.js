// frontend/src/pages/Dashboard.js
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useBooking } from '../context/BookingContext';
import { FaBook, FaChartBar, FaCalendar } from 'react-icons/fa';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useAuth();
  const { bookings, fetchUserBookings } = useBooking();

  useEffect(() => {
    if (user) {
      fetchUserBookings(user.id);
    }
  }, [user]);

  const upcomingBookings = bookings.filter(b => 
    new Date(b.startTime) > new Date() && b.status === 'confirmed'
  ).slice(0, 3);

  return (
    <div className="dashboard">
      <h1>Welcome, {user?.name}!</h1>
      
      <div className="dashboard-stats">
        <div className="stat-card">
          <FaCalendar className="stat-icon" />
          <h3>{bookings.length}</h3>
          <p>Total Bookings</p>
        </div>
        <div className="stat-card">
          <FaBook className="stat-icon" />
          <h3>{upcomingBookings.length}</h3>
          <p>Upcoming</p>
        </div>
        <div className="stat-card">
          <FaChartBar className="stat-icon" />
          <h3>{bookings.filter(b => b.status === 'completed').length}</h3>
          <p>Completed</p>
        </div>
      </div>

      <div className="quick-actions">
        <h2>Quick Actions</h2>
        <div className="action-buttons">
          <Link to="/resources" className="btn btn-primary text-decoration-none">Browse Resources</Link>
          <Link to="/my-bookings" className="btn btn-secondary text-decoration-none">My Bookings</Link>
          <Link to="/analytics" className="btn btn-secondary text-decoration-none">View Analytics</Link>
        </div>
      </div>

      {upcomingBookings.length > 0 && (
        <div className="upcoming-section">
          <h2>Upcoming Bookings</h2>
          <div className="bookings-list">
            {upcomingBookings.map(booking => (
              <div key={booking._id} className="booking-card">
                <h3>{booking.resource.name}</h3>
                <p>{booking.resource.type}</p>
                <p>{new Date(booking.startTime).toLocaleString()}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
