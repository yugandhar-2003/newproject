
// frontend/src/pages/MyBookings.js
import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useBooking } from '../context/BookingContext';
import { FaCalendar, FaClock, FaTimes, FaEdit } from 'react-icons/fa';
import './MyBookings.css';

const MyBookings = () => {
  const { user } = useAuth();
  const { bookings, fetchUserBookings, cancelBooking, updateBooking } = useBooking();
  const [filter, setFilter] = useState('all');
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({});

  useEffect(() => {
    if (user) {
      fetchUserBookings(user.id);
    }
  }, [user]);

  const handleCancel = async (bookingId) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      try {
        await cancelBooking(bookingId);
        fetchUserBookings(user.id);
      } catch (error) {
        alert('Failed to cancel booking');
      }
    }
  };

  const handleEdit = (booking) => {
    setEditingId(booking._id);
    setEditData({
      startTime: new Date(booking.startTime).toISOString().slice(0, 16),
      endTime: new Date(booking.endTime).toISOString().slice(0, 16),
      purpose: booking.purpose
    });
  };

  const handleUpdate = async (bookingId) => {
    try {
      await updateBooking(bookingId, editData);
      setEditingId(null);
      fetchUserBookings(user.id);
    } catch (error) {
      alert('Failed to update booking');
    }
  };

  const filteredBookings = bookings.filter(b => {
    if (filter === 'all') return true;
    return b.status === filter;
  });

  return (
    <div className="my-bookings">
      <h1>My Bookings</h1>

      <div className="filter-tabs">
        <button 
          className={filter === 'all' ? 'active' : ''}
          onClick={() => setFilter('all')}
        >
          All
        </button>
        <button 
          className={filter === 'confirmed' ? 'active' : ''}
          onClick={() => setFilter('confirmed')}
        >
          Confirmed
        </button>
        <button 
          className={filter === 'cancelled' ? 'active' : ''}
          onClick={() => setFilter('cancelled')}
        >
          Cancelled
        </button>
        <button 
          className={filter === 'completed' ? 'active' : ''}
          onClick={() => setFilter('completed')}
        >
          Completed
        </button>
      </div>

      <div className="bookings-list">
        {filteredBookings.length === 0 ? (
          <p className="no-bookings">No bookings found</p>
        ) : (
          filteredBookings.map(booking => (
            <div key={booking._id} className={`booking-item ${booking.status}`}>
              {editingId === booking._id ? (
                <div className="edit-form">
                  <input
                    type="datetime-local"
                    value={editData.startTime}
                    onChange={(e) => setEditData({...editData, startTime: e.target.value})}
                  />
                  <input
                    type="datetime-local"
                    value={editData.endTime}
                    onChange={(e) => setEditData({...editData, endTime: e.target.value})}
                  />
                  <textarea
                    value={editData.purpose}
                    onChange={(e) => setEditData({...editData, purpose: e.target.value})}
                  />
                  <button onClick={() => handleUpdate(booking._id)}>Save</button>
                  <button onClick={() => setEditingId(null)}>Cancel</button>
                </div>
              ) : (
                <>
                  <div className="booking-header">
                    <h3>{booking.resource.name}</h3>
                    <span className={`status-badge ${booking.status}`}>{booking.status}</span>
                  </div>
                  <div className="booking-details">
                    <p><FaCalendar /> {new Date(booking.startTime).toLocaleDateString()}</p>
                    <p><FaClock /> {new Date(booking.startTime).toLocaleTimeString()} - {new Date(booking.endTime).toLocaleTimeString()}</p>
                    <p>Purpose: {booking.purpose || 'N/A'}</p>
                  </div>
                  {booking.status === 'confirmed' && (
                    <div className="booking-actions">
                      <button onClick={() => handleEdit(booking)} className="btn-edit">
                        <FaEdit /> Edit
                      </button>
                      <button onClick={() => handleCancel(booking._id)} className="btn-cancel">
                        <FaTimes /> Cancel
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default MyBookings;