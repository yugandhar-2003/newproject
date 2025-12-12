
// frontend/src/context/BookingContext.js
import React, { createContext, useState, useContext } from 'react';
import axios from 'axios';

const BookingContext = createContext();

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (!context) throw new Error('useBooking must be used within BookingProvider');
  return context;
};

export const BookingProvider = ({ children }) => {
  const [resources, setResources] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchResources = async (filters = {}) => {
    setLoading(true);
    try {
      let url = 'http://localhost:3000/api/resources';
      if (filters.search) url = `http://localhost:3000/api/resources/search?query=${filters.search}`;
      if (filters.type) url = `http://localhost:3000/api/resources/filter?type=${filters.type}`;
      
      const res = await axios.get(url);
      setResources(res.data.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchUserBookings = async (userId) => {
    setLoading(true);
    try {
      const res = await axios.get(`http://localhost:3000/api/users/${userId}/bookings`);
      setBookings(res.data.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const bookResource = async (bookingData) => {
    const res = await axios.post('http://localhost:3000/api/resources/book', bookingData);
    return res.data;
  };

  const cancelBooking = async (bookingId) => {
    const res = await axios.put(`http://localhost:3000/api/resources/${bookingId}/cancel`);
    return res.data;
  };

  const updateBooking = async (bookingId, data) => {
    const res = await axios.put(`http://localhost:3000/api/resources/${bookingId}/update`, data);
    return res.data;
  };

  return (
    <BookingContext.Provider value={{
      resources,
      bookings,
      loading,
      fetchResources,
      fetchUserBookings,
      bookResource,
      cancelBooking,
      updateBooking
    }}>
      {children}
    </BookingContext.Provider>
  );
};