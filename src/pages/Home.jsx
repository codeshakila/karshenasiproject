import React, { useState, useEffect } from "react";
import Header from "../components/Layout/Header";
import Footer from "../components/Layout/Footer";
import { useNavigate } from "react-router-dom";
import "../styles/home.css";
import locationService from "../services/locationService";
import authService from "../services/authService";
import { getFriendlyErrorMessage } from "../services/apiClient";

const Home = () => {
  const navigate = useNavigate();
  const isAuthenticated = authService.isAuthenticated();
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [recentLocations, setRecentLocations] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [loadingHistory, setLoadingHistory] = useState(true);
  const [suggestions, setSuggestions] = useState([]);
  const [error, setError] = useState(null);
  const [historyError, setHistoryError] = useState("");
  const [events, setEvents] = useState([]);

  const [discountedPlaces, setDiscountedPlaces] = useState([]);
  const [loadingDiscounts, setLoadingDiscounts] = useState(true);
  const [discountError, setDiscountError] = useState(null);

  const fetchUserHistory = async () => {
    try {
      // TODO: فراخوانی API برای دریافت تاریخچه و پیشنهادات
    } catch (error) {
      console.error("خطا در دریافت اطلاعات:", error);
    }
  };

  const fetchEventofVisitedLocations = async () => {
    try {
      setHistoryError("");
      const data = await locationService.getEventOfVisitedLocations();
      setEvents(data);
    } catch (err) {
      setHistoryError(
        getFriendlyErrorMessage(
          err,
          "دریافت رویدادهای مکان‌های بازدیدشده انجام نشد. اتصال به سرور را بررسی کنید."
        )
      );
      console.error("خطا در دریافت لوکیشن‌های بازدید شده", err);
    } finally {
      setLoadingHistory(false);
    }
  };

  const fetchDiscountedPlaces = async () => {
    setLoadingDiscounts(true);
    try {
      const data = await locationService.getDiscountedPlaces();
      setDiscountedPlaces(data);
      setDiscountError(null);
    } catch (err) {
      console.error("خطا در دریافت مکان‌های تخفیف‌دار:", err);
      setDiscountError(
        getFriendlyErrorMessage(
          err,
          "دریافت اطلاعات تخفیف‌ها انجام نشد. اتصال به سرور را بررسی کنید."
        )
      );
      setDiscountedPlaces([]);
    } finally {
      setLoadingDiscounts(false);
    }
  };

  useEffect(() => {
    fetchUserHistory();
    if (isAuthenticated) {
      fetchEventofVisitedLocations();
    } else {
      setLoadingHistory(false);
    }
    fetchDiscountedPlaces();
  }, [navigate, isAuthenticated]);

  const goToLoginForPersonalizedFeature = (message) => {
    navigate(`/login?next=${encodeURIComponent("/home")}`, {
      state: { authMessage: message },
    });
  };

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
      setError(getFriendlyErrorMessage(err, "جستجو انجام نشد. عبارت جستجو و اتصال به سرور را بررسی کنید."));
      setSuggestions([]);
    } finally {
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
                    onBlur={() =>
                      setTimeout(() => setShowSuggestions(false), 200)
                    }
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
                  <div className="loading-label">در حال جست و جو</div>
                </div>
              )}

              {!loading &&
                showSuggestions &&
                searchQuery &&
                suggestions.length > 0 && (
                  <div
                    className="search-suggestions"
                    style={{ maxHeight: "200px", overflowY: "auto" }}
                  >
                    <div className="suggestions-header">نتایج جستجو</div>
                    {suggestions
                      .filter((s) => s.name) // filter by name
                      .map((suggestion, index) => (
                        <div
                          key={suggestion.id || index}
                          className="suggestion-item"
                          onClick={() =>
                            (window.location.href = `/locations/${suggestion.id}`)
                          } // navigate on click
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
                            <div className="suggestion-name">
                              {suggestion.name}
                            </div>
                            <div className="suggestion-address">
                              {suggestion.address}
                            </div>
                            <div className="suggestion-Match_percentage">
                              {suggestion.Match_percentage}
                            </div>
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
                  <div className="header-title-wrapper">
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
                </div>

                {!isAuthenticated ? (
                  <div className="guest-feature-card">
                    <div className="guest-feature-icon" aria-hidden="true">🔐</div>
                    <p>تاریخچه‌ی سفرهایت را اینجا ببین</p>
                    <span>برای ثبت مکان‌های بازدیدشده، ابتدا وارد حساب کاربری شو.</span>
                    <button
                      type="button"
                      onClick={() => goToLoginForPersonalizedFeature("برای ثبت مکان‌های بازدیدشده ابتدا وارد حساب کاربری خود شوید.")}
                    >
                      ورود به حساب
                    </button>
                  </div>
                ) : historyError ? (
                  <div className="global-error-message" role="alert">
                    {historyError}
                  </div>
                ) : events.length > 0 ? (
                  <div className="locations-grid">
                    {" "}
                    {/* استفاده از کلاس جدید برای یکپارچگی */}
                    {events.map((event) => (
                      <div
                        key={event.id}
                        className="location-card event-variant"
                      >
                        <div className="location-image">
                          {/* اگر تصویر در API دارید جایگزین کنید، در غیر این صورت از تصویر پیش‌فرض استفاده می‌شود */}
                          <img
                            src={
                              event.image_url ||
                              `https://api.dicebear.com/7.x/shapes/svg?seed=${event.id}`
                            }
                            alt={event.text}
                            loading="lazy"
                          />
                        </div>
                        <div className="location-details">
                          <div>
                            <h4 className="location-name">{event.text}</h4>
                            <div className="location-address">
                              <svg
                                width="14"
                                height="14"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                              >
                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                                <circle cx="12" cy="10" r="3"></circle>
                              </svg>
                              {event.location_name || event.location}
                            </div>
                          </div>

                          <div className="location-meta">
                            <span>
                              {new Date(event.created_at).toLocaleDateString(
                                "fa-IR",
                              )}
                            </span>
                            <span>{event.user_name || "کاربر"}</span>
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

                {!isAuthenticated ? (
                  <div className="guest-feature-card">
                    <div className="guest-feature-icon" aria-hidden="true">✨</div>
                    <p>پیشنهادهای مخصوص تو</p>
                    <span>بعد از ورود، پیشنهادها بر اساس سلیقه و سابقه‌ی سفرت شخصی‌سازی می‌شوند.</span>
                    <button
                      type="button"
                      onClick={() => goToLoginForPersonalizedFeature("برای دیدن پیشنهادهای شخصی‌سازی‌شده ابتدا وارد حساب کاربری خود شوید.")}
                    >
                      ورود و دریافت پیشنهادها
                    </button>
                  </div>
                ) : recommendations.length > 0 ? (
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

        <section className="discount-section">
          <div className="section-container">
            <div className="discount-header">
              <h2>مکان‌ها و رویدادهای تخفیف‌دار</h2>
              <p>پیشنهادهای ویژه‌ای که ممکنه دوست داشته باشی</p>
            </div>

            {loadingDiscounts && (
              <div className="loading-container">
                <div className="loading-spinner"></div>
                <div className="loading-label">در حال دریافت تخفیف‌ها</div>
              </div>
            )}

            {!loadingDiscounts && discountError && (
              <div className="error-message">{discountError}</div>
            )}

            {!loadingDiscounts &&
              !discountError &&
              (discountedPlaces.length > 0 ? (
                <div className="discount-slider">
                  {discountedPlaces.map((item) => (
                    <div key={item.id} className="discount-card">
                      <div className="discount-image">
                        <img
                          src={
                            item.image_url ||
                            item.image ||
                            `https://api.dicebear.com/7.x/shapes/svg?seed=${item.id}`
                          }
                          alt={item.title}
                          loading="lazy"
                        />

                        <span className="discount-badge">
                          {item.discount} تخفیف
                        </span>
                      </div>

                      <div className="discount-content">
                        <h3>{item.title}</h3>

                        <p>{item.location}</p>

                        <div className="discount-footer">
                          <span>⏳ {item.expires}</span>

                          <button
                            onClick={() =>
                              navigate(`/locations/${item.id}`)
                            }
                          >
                            مشاهده
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <p>در حال حاضر تخفیفی فعال نیست!</p>
                </div>
              ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Home;
