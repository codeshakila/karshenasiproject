import React from 'react';
import { useNavigate } from 'react-router-dom';

const LocationCard = ({ location, compact = false }) => {
  const navigate = useNavigate();

  const getCategoryLabel = (category) => {
    const labels = {
      park: 'پارک',
      restaurant: 'رستوران',
      cafe: 'کافه',
      museum: 'موزه',
      cinema: 'سینما',
      shopping: 'مرکز خرید'
    };
    return labels[category] || 'تفریحی';
  };

  const handleViewDetails = () => {
    navigate(`/location/${location.id}`);
  };

  if (compact) {
    return (
      <div className="location-card-compact">
        <h3>{location.name}</h3>
        <p className="category">{getCategoryLabel(location.category)}</p>
        <p className="rating">⭐ {location.rating || 'N/A'}</p>
      </div>
    );
  }

  return (
    <div className="location-card">
      {location.image && (
        <img
          src={location.image}
          alt={location.name}
          className="location-image"
        />
      )}

      <div className="location-info">
        <div className="location-header">
          <h2>{location.name}</h2>
          <span className={`category-badge ${location.category}`}>
            {getCategoryLabel(location.category)}
          </span>
        </div>

        <div className="location-rating">
          <span className="stars">⭐ {location.rating || 'N/A'}</span>
          <span className="reviews">({location.reviews_count || 0} نظر)</span>
        </div>

        <p className="location-description">{location.description}</p>

        <div className="location-details">
          <div className="detail-item">
            <span className="icon">📍</span>
            <span>{location.address}</span>
          </div>

          {location.phone && (
            <div className="detail-item">
              <span className="icon">📞</span>
              <span>{location.phone}</span>
            </div>
          )}

          {location.working_hours && (
            <div className="detail-item">
              <span className="icon">🕒</span>
              <span>{location.working_hours}</span>
            </div>
          )}

          {location.price_range && (
            <div className="detail-item">
              <span className="icon">💰</span>
              <span>{location.price_range}</span>
            </div>
          )}
        </div>

        <div className="location-actions">
          <button className="btn btn-primary" onClick={handleViewDetails}>
            مشاهده جزئیات
          </button>
          <button className="btn btn-secondary">
            مسیریابی
          </button>
        </div>
      </div>
    </div>
  );
};

export default LocationCard;
