import React, { useState, useEffect } from 'react';
import Header from '../components/Layout/Header';
import Footer from '../components/Layout/Footer';
import { useNavigate } from 'react-router-dom';
import '../styles/home.css';
import locationService from '../services/locationService';

const Home = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [recentLocations, setRecentLocations] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [loadingHistory, setLoadingHistory] = useState(true);

  // useEffect(() => {
  //   // دریافت تاریخچه و پیشنهادات از API
  //   fetchUserHistory();
  // }, []);

  // const fetchUserHistory = async () => {
  //   try {
  //     // TODO: فراخوانی API برای دریافت تاریخچه و پیشنهادات
  //     // setRecentLocations(data.recent);
  //     // setRecommendations(data.recommendations);
  //   } catch (error) {
  //     console.error('خطا در دریافت اطلاعات:', error);
  //   }
  // };
  const checkProviderAccess = async () => {
    try {
      // اعتبارسنجی توکن از سمت سرور
      await locationService.validateUser();
      setLoading(true);
      
      // بررسی user_type از localStorage
      const user_type = localStorage.getItem("user_type");
      if (user_type == "serviceprovider") {
        setErrorMessage('شما دسترسی به این بخش ندارید');
        navigate('/home1');
        return;
      }else if(user_type != "serviceuser"){
        navigate('/landing');
      }
      
      // اگر هر دو شرط برقرار بود، کاربر می‌تواند به صفحه دسترسی داشته باشد
    } catch (error) {
      setErrorMessage(error.message || 'شما دسترسی به این بخش ندارید');
      navigate('/landing');
      
    } finally {
      setLoading(false);
    }
  };
  const fetchUserHistory = async () => {
    try {
      // TODO: فراخوانی API برای دریافت تاریخچه و پیشنهادات
      // setRecentLocations(data.recent);
      // setRecommendations(data.recommendations);
    } catch (error) {
      console.error('خطا در دریافت اطلاعات:', error);
    }
  };
useEffect(() => {
  checkProviderAccess();
  fetchUserHistory();

}, [navigate]);

  const handleSearch = (e) => {
    e.preventDefault();
    // TODO: انجام جستجو
    console.log('جستجو برای:', searchQuery);
  };




useEffect(() => {
  const fetchVisitedLocations = async () => {
    try {
      const data = await locationService.getVisitedLocations();
      setRecentLocations(data);
    } catch (err) {
      console.error("خطا در دریافت لوکیشن‌های بازدید شده", err);
    } finally {
      setLoadingHistory(false);
    }
  };

  fetchVisitedLocations();
}, []);

const handlesearchresult = async () => {
  try {
    const data = await locationService.getSearchResult(searchQuery);
    setSuggestions(data);
    setShowSuggestions(true);
  } catch (err) {
    console.error("Search error:", err);
  }
};

  return (
    <div className="home-container">
      <Header />

      <main className="home-main">
        {/* Hero Section - با تمرکز روی جستجو */}
        <section className="hero-section">
          <div className="hero-overlay"></div>
          <div className="hero-content">
            {/* Search Box - بولد و برجسته */}
            <div className="search-container">
              <form onSubmit={handleSearch}>
                <div className="search-box">
                  <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <circle cx="11" cy="11" r="8"></circle>
                    <path d="m21 21-4.35-4.35"></path>
                  </svg>
                  <input
                    type="text"
                    className="search-input"
                    placeholder="دنبال چه جایی می‌گردی؟"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onFocus={() => setShowSuggestions(true)}
                    onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                  />
                  <button 
                    type="button" 
                    className="search-button"
                    onClick={handlesearchresult}
                  >
                    جستجو
                  </button>

                </div>
              </form>

              {/* Search Suggestions */}
              {showSuggestions && suggestions.length > 0 && (
              <div className="search-suggestions">
                <div className="suggestions-header">نتایج جستجو</div>
                {suggestions.map((location) => (
                  <button
                    key={location.id}
                    className="suggestion-item"
                    onClick={() => setSearchQuery(location.name)}
                  >
                    <svg className="suggestion-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                      <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                    <div>
                      <strong>{location.name}</strong>
                      <div className="suggestion-details">
                        {location.address} | رضایت: {location.satisfaction_rate}%
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
            </div>

            {/* سوال زیر جستجو */}
            <h2 className="hero-question">چی تو حالته؟</h2>
          </div>
        </section>

        {/* History & Recommendations Section */}
        <section className="content-section">
          <div className="section-container">
            <div className="two-column-layout">
              {/* ستون راست: تاریخچه */}
              <div className="history-column">
        <div className="column-header">
          <svg
            className="column-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
          >
            <circle cx="12" cy="12" r="10"></circle>
            <polyline points="12 6 12 12 16 14"></polyline>
          </svg>
          <h3>آخرین جاهایی که رفتی</h3>
        </div>

        {recentLocations.length > 0 ? (
          <div className="locations-grid">
            {recentLocations.map((location) => (
              <div key={location.id} className="location-card">
                <div className="location-image">
                  <img
                    src={location.image || "/placeholder.jpg"}
                    alt={location.name}
                  />
                  {location.verified && (
                    <span className="verified-badge">✔️ تایید شده</span>
                  )}
                </div>
                <div className="location-details">
                  <h4 className="location-name">{location.name}</h4>
                  <p className="location-address">{location.address}</p>
                  <div className="location-meta">
                    <span className="satisfaction">
                      رضایت: {location.satisfaction_rate ?? "نامشخص"}
                    </span>
                    {location.visited_date && (
                      <span className="visited-date">
                        تاریخ بازدید: {location.visited_date}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>هنوز جایی نرفتی!</p>
          </div>
        )}
      </div>


              {/* ستون چپ: پیشنهادات */}
              <div className="recommendations-column">
                <div className="column-header">
                  <svg className="column-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                  </svg>
                  <h3>پیشنهاد می‌کنیم بری</h3>
                </div>

                {recommendations.length > 0 ? (
                  <div className="locations-list">
                    {recommendations.map((location, index) => (
                      <div key={index} className="location-item">
                        <div className="location-image">
                          <img src={location.image} alt={location.name} />
                        </div>
                        <div className="location-info">
                          <h4>{location.name}</h4>
                          <p>{location.category}</p>
                          <div className="location-meta">
                            <span className="location-rating">⭐ {location.rating}</span>
                            <span className="location-distance">📍 {location.distance}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="empty-state">
                    <svg className="empty-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
                      <path d="M2 17l10 5 10-5"></path>
                      <path d="M2 12l10 5 10-5"></path>
                    </svg>
                    <p>هنوز پیشنهادی نداریم!</p>
                    <span>با بازدید از مکان‌های مختلف، پیشنهادهای شخصی‌سازی شده دریافت می‌کنی</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Features Section - چرا ما */}
        <section className="features-section">
          <div className="section-container">
            <h2 className="section-title">چرا کجا برم؟</h2>

            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                </div>
                <h3>اطلاعات دقیق مکان</h3>
                <p>جزئیات کامل و به‌روز از هر مکان تفریحی و گردشگری</p>
              </div>

              <div className="feature-card">
                <div className="feature-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                  </svg>
                </div>
                <h3>نظرات واقعی کاربران</h3>
                <p>تجربه‌های واقعی دیگران رو قبل از بازدید بخون</p>
              </div>

              <div className="feature-card">
                <div className="feature-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
                    <path d="M2 17l10 5 10-5"></path>
                    <path d="M2 12l10 5 10-5"></path>
                  </svg>
                </div>
                <h3>پیشنهاد هوشمند</h3>
                <p>بر اساس سلیقه و تاریخچه‌ات، بهترین جاها رو پیشنهاد می‌دیم</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Home;
