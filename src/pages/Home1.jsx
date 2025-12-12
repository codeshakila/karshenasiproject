import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Layout/Header1';
import Footer from '../components/Layout/Footer';
import locationService from '../services/locationService';
import '../styles/home1.css';

const Home1 = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [myLocations, setMyLocations] = useState([]);
  const [errorMessage, setErrorMessage] = useState('');
  const [currentUser, setCurrentUser] = useState(null);
  const [stats, setStats] = useState({
    totalLocations: 0,
    averageRating: 0,
    totalReviews: 0
  });

  // داده‌های موقت برای رتبه‌بندی و پیشنهادات
  const [rankings, setRankings] = useState([
    { rank: 1, name: 'رستوران سنتی کوهسار', rating: 4.8, locations: 5, reviews: 234 },
    { rank: 2, name: 'کافه رویال', rating: 4.7, locations: 3, reviews: 189 },
    { rank: 3, name: 'پارک بازی کودکان', rating: 4.6, locations: 2, reviews: 156 },
    { rank: 4, name: 'باشگاه ورزشی المپیا', rating: 4.5, locations: 4, reviews: 142, isCurrentUser: true },
    { rank: 5, name: 'سینما آزادی', rating: 4.4, locations: 1, reviews: 128 },
  ]);

  const [suggestions, setSuggestions] = useState([
    {
      id: 1,
      title: 'افزودن تصاویر بیشتر',
      description: 'با افزودن تصاویر با کیفیت، رتبه‌بندی شما بهبود می‌یابد',
      priority: 'high',
      impact: '+0.3 امتیاز',
      estimatedTime: '10 دقیقه'
    },
    {
      id: 2,
      title: 'تکمیل اطلاعات تماس',
      description: 'شماره تماس و آدرس دقیق برای همه لوکیشن‌ها را وارد کنید',
      priority: 'medium',
      impact: '+40٪ بازدید',
      estimatedTime: '5 دقیقه'
    },
    {
      id: 3,
      title: 'پاسخ به نظرات کاربران',
      description: 'پاسخگویی به نظرات باعث افزایش اعتماد می‌شود',
      priority: 'low',
      impact: '+0.1 امتیاز',
      estimatedTime: '15 دقیقه'
    },
  ]);
  useEffect(() => {
    const checkProviderAccess = async () => {
      try {
        // اعتبارسنجی توکن از سمت سرور
        await locationService.validateUser();
        setLoading(true);
        
        // بررسی user_type از localStorage
        const user_type = localStorage.getItem("user_type");
        if (user_type !== "serviceprovider") {
          setErrorMessage('شما دسترسی به این بخش ندارید');
          navigate('/home');
          return;
        }
        
        // اگر هر دو شرط برقرار بود، کاربر می‌تواند به صفحه دسترسی داشته باشد
      } catch (error) {
        setErrorMessage(error.message || 'شما دسترسی به این بخش ندارید');
        navigate('/landing');
        
      } finally {
        setLoading(false);
      }
    };
  
    checkProviderAccess();
  }, [navigate]);
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      
      // دریافت اطلاعات کاربر فعلی
      const storedUser = JSON.parse(localStorage.getItem('user') || 'null');
      setCurrentUser(storedUser);

      if (storedUser?.id) {
        // دریافت لوکیشن‌های واقعی کاربر
        const locationsData = await locationService.getRecreationalLocations({
          user: storedUser.id,
          ordering: '-created_at'
        });

        setMyLocations(locationsData);

        // محاسبه آمار واقعی
        const totalLocs = locationsData.length;
        const avgRating = totalLocs > 0
          ? locationsData.reduce((sum, loc) => sum + (loc.satisfaction_rate || 0), 0) / totalLocs
          : 0;
        const totalRevs = locationsData.reduce((sum, loc) => sum + (loc.reviews_count || 0), 0);

        setStats({
          totalLocations: totalLocs,
          averageRating: avgRating.toFixed(1),
          totalReviews: totalRevs
        });
      }
    } catch (error) {
      console.error('خطا در دریافت اطلاعات:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEditLocation = (locationId) => {
    navigate(`/edit-location/${locationId}`);
  };

  const handleViewLocation = (locationId) => {
    navigate(`/location/${locationId}`);
  };

  const handleDeleteLocation = async (locationId) => {
    if (window.confirm('آیا از حذف این لوکیشن اطمینان دارید؟')) {
      try {
        await locationService.deleteLocation(locationId);
        // بروزرسانی لیست
        setMyLocations(myLocations.filter(loc => loc.id !== locationId));
        // بروزرسانی آمار
        setStats(prev => ({
          ...prev,
          totalLocations: prev.totalLocations - 1
        }));
      } catch (error) {
        alert('خطا در حذف لوکیشن');
        console.error(error);
      }
    }
  };

  const getStatusLabel = (status) => {
    const labels = {
      open: 'فعال',
      closed: 'بسته',
      busy: 'شلوغ',
      maintenance: 'در حال تعمیر',
    };
    return labels[status] || status;
  };

  const getStatusClass = (status) => {
    return status === 'open' ? 'active' : 'inactive';
  };

  const getPriorityColor = (priority) => {
    const colors = {
      high: '#f56565',
      medium: '#ed8936',
      low: '#48bb78'
    };
    return colors[priority] || '#718096';
  };

  const getPriorityLabel = (priority) => {
    const labels = {
      high: 'اولویت بالا',
      medium: 'اولویت متوسط',
      low: 'اولویت پایین'
    };
    return labels[priority] || priority;
  };

  if (loading) {
    return (
      <div className="page-container">
        <Header />
        <div className="loading-container">
          <div className="spinner"></div>
          <p>در حال بارگذاری اطلاعات...</p>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="page-container">
      <Header />

      <div className="home1-container">
        {/* Header Section */}
        <div className="page-header">
          <div className="header-content">
            <h1>داشبورد ارائه‌دهنده</h1>
            <p>مدیریت و بهبود مجموعه لوکیشن‌های خود</p>
          </div>
          <div className="header-stats-mini">
            <div className="mini-stat">
              <span className="mini-stat-value">{stats.totalLocations}</span>
              <span className="mini-stat-label">کل لوکیشن‌ها</span>
            </div>
            <div className="mini-stat">
              <span className="mini-stat-value">{stats.averageRating}</span>
              <span className="mini-stat-label">میانگین امتیاز</span>
            </div>
            <div className="mini-stat">
              <span className="mini-stat-value">{stats.totalReviews}</span>
              <span className="mini-stat-label">کل نظرات</span>
            </div>
          </div>
        </div>

        {/* Grid Layout: Rankings + Suggestions */}
        <div className="home1-grid">
          {/* Rankings Section */}
          <div className="section-card rankings-section">
            <div className="section-header">
              <h2>رتبه‌بندی ارائه‌دهندگان</h2>
              <span className="section-subtitle">موقعیت شما بین تمام ارائه‌دهندگان</span>
            </div>
            <div className="rankings-list">
              {rankings.map((item) => (
                <div
                  key={item.rank}
                  className={`ranking-item ${item.isCurrentUser ? 'current-user' : ''} ${
                    item.rank <= 3 ? `top-${item.rank}` : ''
                  }`}
                >
                  <div className="rank-badge">{item.rank}</div>
                  <div className="provider-info">
                    <h4 className="provider-name">
                      {item.name}
                      {item.isCurrentUser && <span className="you-badge">شما</span>}
                    </h4>
                    <div className="provider-meta">
                      <span className="rating">⭐ {item.rating}</span>
                      <span className="locations-count">📍 {item.locations} لوکیشن</span>
                      <span className="reviews-count">💬 {item.reviews} نظر</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Suggestions Section */}
          <div className="section-card suggestions-section">
            <div className="section-header">
              <h2>پیشنهادات بهبود</h2>
              <span className="section-subtitle">راهکارهایی برای افزایش کیفیت</span>
            </div>
            <div className="suggestions-list">
              {suggestions.map((suggestion) => (
                <div
                  key={suggestion.id}
                  className="suggestion-card"
                  style={{ borderLeftColor: getPriorityColor(suggestion.priority) }}
                >
                  <div className="suggestion-header">
                    <div className="suggestion-title-row">
                      <h4>{suggestion.title}</h4>
                      <span
                        className="priority-badge"
                        style={{ backgroundColor: getPriorityColor(suggestion.priority) }}
                      >
                        {getPriorityLabel(suggestion.priority)}
                      </span>
                    </div>
                    <p className="suggestion-description">{suggestion.description}</p>
                  </div>
                  <div className="suggestion-footer">
                    <div className="suggestion-meta">
                      <span className="impact-badge">{suggestion.impact}</span>
                      <span className="time-badge">⏱ {suggestion.estimatedTime}</span>
                    </div>
                    <button className="btn-apply">اعمال</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* My Locations Section */}
        <div className="section-card locations-section">
          <div className="section-header">
            <h2>لوکیشن‌های من</h2>
            <button
              className="btn-add-location"
              onClick={() => navigate('/create-location')}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor">
                <path d="M10 5v10M5 10h10" strokeWidth="2" strokeLinecap="round" />
              </svg>
              افزودن لوکیشن جدید
            </button>
          </div>

          {myLocations.length === 0 ? (
            <div className="empty-locations">
              <svg className="empty-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <h3>هنوز لوکیشنی ثبت نکرده‌اید</h3>
              <p>برای شروع، اولین لوکیشن خود را اضافه کنید</p>
              <button
                className="btn-primary"
                onClick={() => navigate('/create-location')}
              >
                افزودن اولین لوکیشن
              </button>
            </div>
          ) : (
            <div className="locations-grid">
              {myLocations.map((location) => (
                <div key={location.id} className="location-card">
                  <div className="location-image-wrapper">
                    {location.image ? (
                      <img
                        src={location.image}
                        alt={location.name}
                        className="location-image"
                      />
                    ) : (
                      <div className="location-image-placeholder">
                        <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                          <circle cx="12" cy="10" r="3" />
                        </svg>
                      </div>
                    )}
                    <span className={`status-badge ${getStatusClass(location.status)}`}>
                      {getStatusLabel(location.status)}
                    </span>
                  </div>

                  <div className="location-content">
                    <div className="location-header">
                      <h3 className="location-name">{location.name}</h3>
                      <span className="location-category">
                        {location.category || 'عمومی'}
                      </span>
                    </div>

                    <div className="location-stats">
                      {location.satisfaction_rate && (
                        <div className="stat">
                          <svg className="stat-icon" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                          </svg>
                          <span>{location.satisfaction_rate}%</span>
                        </div>
                      )}
                      <div className="stat">
                        <svg className="stat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                        </svg>
                        <span>{location.reviews_count || 0} نظر</span>
                      </div>
                    </div>

                    <div className="location-actions">
                      <button
                        className="btn-action btn-edit"
                        onClick={() => handleEditLocation(location.id)}
                      >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                          <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                        </svg>
                        ویرایش
                      </button>
                      <button
                        className="btn-action btn-view"
                        onClick={() => handleViewLocation(location.id)}
                      >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                          <circle cx="12" cy="12" r="3" />
                        </svg>
                        مشاهده
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Home1;
