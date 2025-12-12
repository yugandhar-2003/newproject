// frontend/src/pages/ResourceDetail.js
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useBooking } from '../context/BookingContext';
import { useAuth } from '../context/AuthContext';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import './ResourceDetail.css';

const ResourceDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { bookResource } = useBooking();
  const [resource, setResource] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showBooking, setShowBooking] = useState(false);
  const [bookingData, setBookingData] = useState({
    startTime: '',
    endTime: '',
    purpose: ''
  });
  const [alert, setAlert] = useState(null);

  useEffect(() => {
    fetchResource();
  }, [id]);

  const fetchResource = async () => {
    try {
      const res = await axios.get(`http://localhost:3000/api/resources/${id}`);
      setResource(res.data.data);
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    try {
      await bookResource({
        resourceId: id,
        ...bookingData
      });
      setAlert({ type: 'success', message: 'Booking confirmed!' });
      setTimeout(() => {
        navigate('/my-bookings');
      }, 2000);
    } catch (error) {
      setAlert({ type: 'error', message: error.response?.data?.message || 'Booking failed' });
    }
  };

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (!resource) return <div>Resource not found</div>;

  return (
    <div className="resource-detail">
      {alert && (
        <div className={`alert alert-${alert.type}`}>
          {alert.message}
        </div>
      )}

      <div className="detail-container">
        <div className="detail-images">
          {resource.images && resource.images.length > 0 ? (
            <Slider {...sliderSettings}>
              {resource.images.map((img, idx) => (
                <div key={idx}>
                  <img src={img} alt={`${resource.name} ${idx + 1}`} />
                </div>
              ))}
            </Slider>
          ) : (
            <div className="placeholder-image large">{resource.type}</div>
          )}
        </div>

        <div className="detail-info">
          <h1>{resource.name}</h1>
          <p className="resource-type">{resource.type}</p>
          <p className="resource-capacity">Capacity: {resource.capacity} people</p>
          <p className="resource-description">{resource.description}</p>

          {resource.amenities && resource.amenities.length > 0 && (
            <div className="amenities">
              <h3>Amenities</h3>
              <ul>
                {resource.amenities.map((amenity, idx) => (
                  <li key={idx}>{amenity}</li>
                ))}
              </ul>
            </div>
          )}

          <button 
            className="btn btn-primary"
            onClick={() => setShowBooking(!showBooking)}
          >
            {showBooking ? 'Hide Booking Form' : 'Book This Resource'}
          </button>
        </div>
      </div>

      {showBooking && (
        <div className="booking-form">
          <h2>Book Resource</h2>
          <form onSubmit={handleBooking}>
            <div className="form-group">
              <label>Start Time</label>
              <input
                type="datetime-local"
                value={bookingData.startTime}
                onChange={(e) => setBookingData({...bookingData, startTime: e.target.value})}
                required
              />
            </div>
            <div className="form-group">
              <label>End Time</label>
              <input
                type="datetime-local"
                value={bookingData.endTime}
                onChange={(e) => setBookingData({...bookingData, endTime: e.target.value})}
                required
              />
            </div>
            <div className="form-group">
              <label>Purpose</label>
              <textarea
                value={bookingData.purpose}
                onChange={(e) => setBookingData({...bookingData, purpose: e.target.value})}
                rows="3"
              />
            </div>
            <button type="submit" className="btn btn-primary">Confirm Booking</button>
          </form>
        </div>
      )}
    </div>
  );
};

export default ResourceDetail;