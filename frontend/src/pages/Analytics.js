// frontend/src/pages/Analytics.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import './Analytics.css';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

const Analytics = () => {
  const [analytics, setAnalytics] = useState(null);
  const [topRooms, setTopRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const [analyticsRes, topRoomsRes] = await Promise.all([
        axios.get('http://localhost:3000/api/analytics/usage'),
        axios.get('http://localhost:3000/api/analytics/top-rooms')
      ]);
      
      setAnalytics(analyticsRes.data.data);
      setTopRooms(topRoomsRes.data.data);
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading analytics...</div>;
  if (!analytics) return <div>No data available</div>;

  const statusData = analytics.statusBreakdown.map(item => ({
    name: item._id,
    value: item.count
  }));

  const typeData = analytics.typeBreakdown.map(item => ({
    name: item._id,
    value: item.count
  }));

  const topRoomsData = topRooms.map(item => ({
    name: item.resource.name,
    bookings: item.count
  }));

  return (
    <div className="analytics-page">
      <h1>Booking Analytics</h1>

      <div className="stats-overview">
        <div className="stat-box">
          <h3>Total Bookings</h3>
          <p className="stat-number">{analytics.totalBookings}</p>
        </div>
        <div className="stat-box">
          <h3>Resources</h3>
          <p className="stat-number">{typeData.length}</p>
        </div>
        <div className="stat-box">
          <h3>Active Users</h3>
          <p className="stat-number">--</p>
        </div>
      </div>

      <div className="charts-grid">
        <div className="chart-container">
          <h2>Bookings Over Time</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={analytics.chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="bookings" stroke="#8884d8" activeDot={{ r: 8 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-container">
          <h2>Booking Status Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-container">
          <h2>Bookings by Resource Type</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={typeData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="value" fill="#82ca9d" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-container">
          <h2>Top 5 Most Booked Resources</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={topRoomsData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="name" type="category" width={150} />
              <Tooltip />
              <Legend />
              <Bar dataKey="bookings" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Analytics;