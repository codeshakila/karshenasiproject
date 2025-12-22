import React, { useState, useEffect } from "react";
import Header from "../components/Layout/Header";
import Footer from "../components/Layout/Footer";
import { useNavigate } from "react-router-dom";
import "../styles/home.css";
import locationService from "../services/locationService";

const Home = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [recentLocations, setRecentLocations] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [loadingHistory, setLoadingHistory] = useState(true);
  const [suggestions, setSuggestions] = useState([]);
  const [error, setError] = useState(null);
  

  const checkProviderAccess = async () => {
    try {
      await locationService.validateUser();
      setLoading(true);

      const user_type = localStorage.getItem("user_type");
      if (user_type === "serviceprovider") {
        setErrorMessage("شما دسترسی به این بخش ندارید");
        navigate("/home1");
        return;
      } else if (user_type !== "serviceuser") {
        navigate("/landing");
      }
    } catch (error) {
      setErrorMessage(error.message || "شما دسترسی به این بخش ندارید");
      navigate("/landing");
    } finally {
      setLoading(false);
    }
  };

  const fetchUserHistory = async () => {
    try {
      // TODO: فراخوانی API برای دریافت تاریخچه و پیشنهادات
    } catch (error) {
      console.error("خطا در دریافت اطلاعات:", error);
    }
  };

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

  useEffect(() => {
    checkProviderAccess();
    fetchUserHistory();
    fetchVisitedLocations();
  }, [navigate]);

  

  

  // Handle search submit
  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const results = await locationService.getSearchResult(searchQuery);
      setSuggestions(results); // fill suggestions with backend response
      setShowSuggestions(true);
      setError(null);
    } catch (err) {
      setError(err.message);
      setSuggestions([]);
    }finally {
      setLoading(false); // stop loading
  }

  };



  return (
    <div className="home-container">
      <Header />

      <main className="home-main">
        <section className="hero-section">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h2 className="hero-question">چی تو حالته؟</h2>

        <div className="search-container">
          <form onSubmit={handleSearch}>
            <div className="search-box">
              <svg
                className="search-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
              >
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
                type="submit"
                className="search-submit-btn"
                aria-label="جستجو"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M5 12h14M12 5l7 7-7 7"></path>
                </svg>
              </button>
            </div>
          </form>

          {error && <div className="error-message">{error}</div>}
          {loading && (
            <div className="loading-container">
              <div className="loading-spinner"></div>
              <div className="loading-label">در حال  جست و جو</div>
            </div>
          )}

          {!loading && showSuggestions && searchQuery && suggestions.length > 0 && (
            <div className="search-suggestions" style={{ maxHeight: "200px", overflowY: "auto" }}>
              <div className="suggestions-header">نتایج جستجو</div>
              {suggestions
                .filter((s) => s.name) // filter by name
                .map((suggestion, index) => (
                  <div
                    key={suggestion.id || index}
                    className="suggestion-item"
                    onClick={() => window.location.href = `/locations/${suggestion.id}`} // navigate on click
                    style={{ cursor: "pointer" }}
                  >
                    <svg
                      className="suggestion-icon"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                    >
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                      <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                    <div className="suggestion-text">
                      <div className="suggestion-name">{suggestion.name}</div>
                      <div className="suggestion-address">{suggestion.address}</div>
                      <div className="suggestion-Match_percentage">{suggestion.Match_percentage}</div>
                    </div>
                  </div>
                ))}
            </div>
          )}


        </div>
      </div>
    </section>

        <section className="content-section">
          <div className="section-container">
            <div className="two-column-layout">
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

              <div className="recommendations-column">
                <div className="column-header">
                  <svg
                    className="column-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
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
                            <span className="location-rating">
                              ⭐ {location.rating}
                            </span>
                            <span className="location-distance">
                              📍 {location.distance}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="empty-state">
                    <svg
                      className="empty-icon"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                    >
                      <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
                      <path d="M2 17l10 5 10-5"></path>
                      <path d="M2 12l10 5 10-5"></path>
                    </svg>
                    <p>هنوز پیشنهادی نداریم!</p>
                    <span>
                      با بازدید از مکان‌های مختلف، پیشنهادهای شخصی‌سازی شده
                      دریافت می‌کنی
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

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
