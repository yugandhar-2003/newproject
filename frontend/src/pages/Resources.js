// frontend/src/pages/Resources.js
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useBooking } from '../context/BookingContext';
import { FaSearch } from 'react-icons/fa';
import './Resources.css';

const Resources = () => {
  const { resources, fetchResources, loading } = useBooking();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchResources();
  }, []);

  const handleSearch = () => {
    fetchResources({ search });
  };

  const handleFilter = (type) => {
    setFilter(type);
    if (type === 'all') {
      fetchResources();
    } else {
      fetchResources({ type });
    }
  };

  return (
    <div className="resources-page">
      <h1>Available Resources</h1>

      <div className="search-filter-bar">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search resources..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          />
          <button onClick={handleSearch}>
            <FaSearch />
          </button>
        </div>

        <div className="filter-buttons">
          <button 
            className={filter === 'all' ? 'active' : ''}
            onClick={() => handleFilter('all')}
          >
            All
          </button>
          <button 
            className={filter === 'room' ? 'active' : ''}
            onClick={() => handleFilter('room')}
          >
            Rooms
          </button>
          <button 
            className={filter === 'lab' ? 'active' : ''}
            onClick={() => handleFilter('lab')}
          >
            Labs
          </button>
          <button 
            className={filter === 'sports' ? 'active' : ''}
            onClick={() => handleFilter('sports')}
          >
            Sports
          </button>
        </div>
      </div>

      {loading ? (
        <div className="loading">Loading...</div>
      ) : (
        <div className="resources-grid">
          {resources.map(resource => (
            <Link 
              key={resource._id} 
              to={`/resources/${resource._id}`}
              className="resource-card"
            >
              <div className="resource-image">
                {resource.images && resource.images[0] ? (
                  <img src={resource.images[0]} alt={resource.name} />
                ) : (
                  <div className="placeholder-image">{resource.type}</div>
                )}
              </div>
              <div className="resource-info">
                <h3>{resource.name}</h3>
                <p className="resource-type">{resource.type}</p>
                <p className="resource-capacity">Capacity: {resource.capacity}</p>
                <p className="resource-description">{resource.description}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Resources;