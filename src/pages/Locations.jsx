import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Header1 from '../components/Layout/Header1';
import Footer from '../components/Layout/Footer';
import locationService from '../services/locationService';
import { getFriendlyErrorMessage } from '../services/apiClient';
import '../styles/locations.css';

const getLocationImage = (location) => {
  if (location.image) return location.image;

  const imageMedia = (location.media || []).find((item) => item.type === 'image');
  return imageMedia?.thumbnail || imageMedia?.url || null;
};

const Locations = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // فیلترها و جستجو
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [filters, setFilters] = useState({
    status: 'all',
    sortBy: '-created_at',
    minRating: 0
  });

  useEffect(() => {
    fetchLocations();
  }, [filters, searchQuery]);

  const fetchLocations = async () => {
    try {
      setLoading(true);
      setError('');

      const queryParams = {
        ordering: filters.sortBy
      };

      if (searchQuery.trim()) {
        queryParams.search = searchQuery.trim();
      }

      if (filters.status !== 'all') {
        queryParams.status = filters.status;
      }

      const data = await locationService.getRecreationalLocations(queryParams);
      
      // فیلتر کردن بر اساس امتیاز (در سمت کلاینت)
      let filteredData = data;
      if (filters.minRating > 0) {
        filteredData = data.filter(loc => 
          (loc.satisfaction_rate || 0) >= filters.minRating
        );
      }

      setLocations(filteredData);
    } catch (err) {
      setError(getFriendlyErrorMessage(err, 'دریافت لیست مکان‌ها انجام نشد. اتصال به سرور و فیلترهای انتخاب‌شده را بررسی کنید.'));
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchLocations();
  };

  const handleFilterChange = (filterName, value) => {
    setFilters(prev => ({
      ...prev,
      [filterName]: value
    }));
  };

  const handleLocationClick = (locationId) => {
    navigate(`/locations/${locationId}`);
  };

  const getStatusLabel = (status) => {
    const labels = {
      open: 'باز',
      closed: 'بسته',
      busy: 'شلوغ',
      maintenance: 'در حال تعمیر',
    };
    return labels[status] || status;
  };

  const getStatusClass = (status) => {
    return `location-status-badge status-${status}`;
  };

  if (loading) {
    return (
      <div className="locations-page-shell">
        <Header1 />
        <div className="locations-loading-container">
          <div className="locations-spinner"></div>
          <p>در حال بارگذاری...</p>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="locations-page-shell">
      <Header1 />

      <div className="locations-page-container">
        <section className="locations-hero">
          <div className="locations-hero-copy">
            <span className="locations-eyebrow">کشف تجربه‌های تازه</span>
            <h1>مکان‌های تفریحی ایران</h1>
            <p>
              مکان مناسب خودت را پیدا کن، جزئیاتش را ببین و برای تجربه‌ای بهتر
              برنامه‌ریزی کن.
            </p>
          </div>

          <form onSubmit={handleSearch} className="locations-search-form">
            <label className="locations-search-box">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                <circle cx="11" cy="11" r="7" strokeWidth="2" />
                <path d="m20 20-4-4" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <input
                type="search"
                placeholder="جستجو بر اساس نام یا آدرس..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="جستجوی مکان"
              />
              <button type="submit">جستجو</button>
            </label>
          </form>
        </section>

        {/* Filters Bar */}
        <div className="filters-container">
          <div className="filters-wrapper">
            <div className="filter-group">
              <label>مرتب‌سازی:</label>
              <select
                value={filters.sortBy}
                onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                className="filter-select"
              >
                <option value="-created_at">جدیدترین</option>
                <option value="created_at">قدیمی‌ترین</option>
                <option value="name">نام (الفبا)</option>
                <option value="-satisfaction_rate">بیشترین امتیاز</option>
                <option value="satisfaction_rate">کمترین امتیاز</option>
                <option value="average_cost">ارزان‌ترین</option>
                <option value="-average_cost">گران‌ترین</option>
              </select>
            </div>

            <div className="filter-group">
              <label>وضعیت:</label>
              <select
                value={filters.status}
                onChange={(e) => handleFilterChange('status', e.target.value)}
                className="filter-select"
              >
                <option value="all">همه</option>
                <option value="open">باز</option>
                <option value="closed">بسته</option>
                <option value="busy">شلوغ</option>
                <option value="maintenance">در حال تعمیر</option>
              </select>
            </div>

            <div className="filter-group">
              <label>حداقل امتیاز:</label>
              <select
                value={filters.minRating}
                onChange={(e) => handleFilterChange('minRating', parseInt(e.target.value))}
                className="filter-select"
              >
                <option value="0">همه</option>
                <option value="70">70% به بالا</option>
                <option value="80">80% به بالا</option>
                <option value="90">90% به بالا</option>
              </select>
            </div>

            <div className="results-count">
              <span>{locations.length} مکان یافت شد</span>
            </div>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="locations-error-message" role="alert">{error}</div>
        )}

        {/* Locations Grid */}
        {locations.length === 0 ? (
          <div className="locations-empty-state">
            <svg className="locations-empty-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.35-4.35"></path>
            </svg>
            <h3>موردی یافت نشد</h3>
            <p>لطفا فیلترها یا عبارت جستجو را تغییر دهید</p>
          </div>
        ) : (
          <div className="locations-grid">
            {locations.map((location) => (
              <div
                key={location.id}
                className="location-card"
                onClick={() => handleLocationClick(location.id)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    handleLocationClick(location.id);
                  }
                }}
                role="button"
                tabIndex={0}
              >
                <div className="location-image-section">
                  {getLocationImage(location) ? (
                    <img src={getLocationImage(location)} alt={location.name} className="location-image" />
                  ) : (
                    <div className="location-image-placeholder">
                      <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                    </div>
                  )}
                  <span className={getStatusClass(location.status)}>
                    {getStatusLabel(location.status)}
                  </span>
                  {location.verified && (
                    <span className="verified-badge" title="تایید شده">
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M10 2l2.5 5 5.5.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.5-.8z" />
                      </svg>
                    </span>
                  )}
                </div>

                <div className="location-info-section">
                  <h3 className="location-title">{location.name}</h3>
                  
                  <div className="location-address">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    <span>{location.address}</span>
                  </div>

                  {location.description && (
                    <p className="location-description">
                      {location.description.length > 100
                        ? `${location.description.substring(0, 100)}...`
                        : location.description}
                    </p>
                  )}

                  <div className="location-meta">
                    {location.satisfaction_rate !== undefined && location.satisfaction_rate !== null && (
                      <div className="meta-item rating">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                        <span>{location.satisfaction_rate}%</span>
                      </div>
                    )}

                    {location.average_cost && (
                      <div className="meta-item cost">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                          <line x1="12" y1="1" x2="12" y2="23"></line>
                          <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                        </svg>
                        <span>{location.average_cost.toLocaleString()} تومان</span>
                      </div>
                    )}

                    {location.capacity && (
                      <div className="meta-item capacity">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                          <circle cx="9" cy="7" r="4"></circle>
                          <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                          <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                        </svg>
                        <span>{location.capacity} نفر</span>
                      </div>
                    )}

                    {location.distance && (
                      <div className="meta-item distance">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                          <circle cx="12" cy="12" r="10"></circle>
                          <polyline points="12 6 12 12 16 14"></polyline>
                        </svg>
                        <span>{location.distance} کیلومتر</span>
                      </div>
                    )}

                    {location.review_count !== undefined && (
                      <div className="meta-item reviews">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                          <path d="M20 11.5a7.5 7.5 0 0 1-8 7.5 8.7 8.7 0 0 1-3.5-.7L4 20l1.7-3.7A7.4 7.4 0 0 1 4 11.5 7.5 7.5 0 0 1 12 4a7.5 7.5 0 0 1 8 7.5Z" strokeWidth="1.8" />
                        </svg>
                        <span>{location.review_count} نظر</span>
                      </div>
                    )}
                  </div>

                  {location.service_hours && (
                    <div className="location-hours">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <circle cx="12" cy="12" r="10"></circle>
                        <polyline points="12 6 12 12 16 14"></polyline>
                      </svg>
                      <span>{location.service_hours}</span>
                    </div>
                  )}

                  {location.features && location.features.length > 0 && (
                    <div className="location-features">
                      {location.features.slice(0, 3).map((feature, index) => (
                        <span key={index} className="feature-tag">
                          {feature}
                        </span>
                      ))}
                      {location.features.length > 3 && (
                        <span className="feature-tag more">
                          +{location.features.length - 3}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default Locations;
