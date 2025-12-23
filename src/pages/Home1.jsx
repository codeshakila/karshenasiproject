import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Layout/Header1";
import Footer from "../components/Layout/Footer";
import locationService from "../services/locationService";
import "../styles/home1.css";

const Home1 = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [myLocations, setMyLocations] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [currentUser, setCurrentUser] = useState(null);
  const [stats, setStats] = useState({
    totalLocations: 0,
    averageRating: 0,
    totalReviews: 0,
  });

  const [rankings, setRankings] = useState([
    {
      rank: 1,
      name: "رستوران سنتی کوهسار",
      rating: 4.8,
      locations: 5,
      reviews: 234,
    },
    { rank: 2, name: "کافه رویال", rating: 4.7, locations: 3, reviews: 189 },
    {
      rank: 3,
      name: "پارک بازی کودکان",
      rating: 4.6,
      locations: 2,
      reviews: 156,
    },
    {
      rank: 4,
      name: "باشگاه ورزشی المپیا",
      rating: 4.5,
      locations: 4,
      reviews: 142,
      isCurrentUser: true,
    },
    { rank: 5, name: "سینما آزادی", rating: 4.4, locations: 1, reviews: 128 },
  ]);

  const [suggestions, setSuggestions] = useState([
    {
      id: 1,
      title: "افزودن تصاویر بیشتر",
      description: "با افزودن تصاویر با کیفیت، رتبه‌بندی شما بهبود می‌یابد",
      priority: "high",
      impact: "+0.3 امتیاز",
      estimatedTime: "10 دقیقه",
    },
    {
      id: 2,
      title: "تکمیل اطلاعات تماس",
      description: "شماره تماس و آدرس دقیق برای همه لوکیشن‌ها را وارد کنید",
      priority: "medium",
      impact: "+40٪ بازدید",
      estimatedTime: "5 دقیقه",
    },
    {
      id: 3,
      title: "پاسخ به نظرات کاربران",
      description: "پاسخگویی به نظرات باعث افزایش اعتماد می‌شود",
      priority: "low",
      impact: "+0.1 امتیاز",
      estimatedTime: "15 دقیقه",
    },
  ]);

  useEffect(() => {
    const checkProviderAccess = async () => {
      try {
        await locationService.validateUser();
        setLoading(true);

        const user_type = localStorage.getItem("user_type");
        if (user_type !== "serviceprovider") {
          setErrorMessage("شما دسترسی به این بخش ندارید");
          navigate("/home");
          return;
        }
      } catch (error) {
        setErrorMessage(error.message || "شما دسترسی به این بخش ندارید");
        navigate("/landing");
      } finally {
        setLoading(false);
      }
    };

    checkProviderAccess();
  }, [navigate]);

  useEffect(() => {
    fetchData();
    fetchRankings();
  }, []);

  async function fetchRankings() {
    try {
      const locationTable = await locationService.getLocationTable();
      setRankings(locationTable);
    } catch (error) {
      console.error(error.message);
    }
  }

  const fetchData = async () => {
    try {
      setLoading(true);

      const locationsData = await locationService.getRecreationalLocations({});
      setMyLocations(locationsData);

      const totalLocs = locationsData.length;
      const avgRating =
        totalLocs > 0
          ? locationsData.reduce(
              (sum, loc) => sum + (loc.satisfaction_rate || 0),
              0
            ) / totalLocs
          : 0;
      const totalRevs = locationsData.reduce(
        (sum, loc) => sum + (loc.review_count || 0),
        0
      );

      setStats({
        totalLocations: totalLocs,
        averageRating: avgRating.toFixed(1),
        totalReviews: totalRevs,
      });
    } catch (error) {
      console.error("خطا در دریافت اطلاعات:", error);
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
    if (window.confirm("آیا از حذف این لوکیشن اطمینان دارید؟")) {
      try {
        await locationService.deleteLocation(locationId);
        setMyLocations(myLocations.filter((loc) => loc.id !== locationId));
        setStats((prev) => ({
          ...prev,
          totalLocations: prev.totalLocations - 1,
        }));
      } catch (error) {
        alert("خطا در حذف لوکیشن");
        console.error(error);
      }
    }
  };

  const getStatusLabel = (status) => {
    const labels = {
      open: "فعال",
      closed: "بسته",
      busy: "شلوغ",
      maintenance: "در حال تعمیر",
    };
    return labels[status] || status;
  };

  const getStatusClass = (status) => {
    return status === "open" ? "active" : "inactive";
  };

  const getPriorityColor = (priority) => {
    const colors = {
      high: "#f56565",
      medium: "#ed8936",
      low: "#48bb78",
    };
    return colors[priority] || "#718096";
  };

  const getPriorityLabel = (priority) => {
    const labels = {
      high: "اولویت بالا",
      medium: "اولویت متوسط",
      low: "اولویت پایین",
    };
    return labels[priority] || priority;
  };

  if (loading) {
    return (
      <div className="home1-page-container">
        <Header />
        <div className="home1-loading-container">
          <div className="home1-spinner"></div>
          <p>در حال بارگذاری اطلاعات...</p>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="home1-page-container">
      <Header />

      <main className="home1-main">
        {/* Hero Section with Stats */}
        <section className="home1-hero-section">
          <div className="home1-hero-overlay"></div>
          <div className="home1-hero-content">
            <div className="home1-welcome-text">
              <h1 className="home1-page-title">داشبورد ارائه‌دهنده</h1>
              <p className="home1-page-subtitle">
                مدیریت و بهبود مجموعه لوکیشن‌های خود
              </p>
            </div>

            <div className="home1-stats-grid">
              <div className="home1-stat-card">
                <div className="home1-stat-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path
                      d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle cx="12" cy="10" r="3" strokeWidth="2" />
                  </svg>
                </div>
                <div className="home1-stat-info">
                  <span className="home1-stat-value">
                    {stats.totalLocations}
                  </span>
                  <span className="home1-stat-label">کل لوکیشن‌ها</span>
                </div>
              </div>

              <div className="home1-stat-card">
                <div className="home1-stat-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path
                      d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div className="home1-stat-info">
                  <span className="home1-stat-value">
                    {stats.averageRating}
                  </span>
                  <span className="home1-stat-label">میانگین امتیاز</span>
                </div>
              </div>

              <div className="home1-stat-card">
                <div className="home1-stat-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path
                      d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div className="home1-stat-info">
                  <span className="home1-stat-value">{stats.totalReviews}</span>
                  <span className="home1-stat-label">کل نظرات</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <div className="home1-container">
          {/* Two Column Grid */}
          <div className="home1-two-column-grid">
            {/* Rankings Section */}
            <section className="home1-section-card home1-rankings-section">
              <div className="home1-section-header">
                <div className="home1-section-title-wrapper">
                  <svg
                    className="home1-section-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path
                      d="M16 16v6M12 14v8M8 12v10M6 20h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2z"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <div>
                    <h2>رتبه‌بندی ارائه‌دهندگان</h2>
                    <p className="home1-section-subtitle">
                      موقعیت شما بین تمام ارائه‌دهندگان
                    </p>
                  </div>
                </div>
              </div>

              <div className="home1-rankings-list">
                {rankings.map((item) => (
                  <div
                    key={item.rank}
                    className={`home1-ranking-item ${
                      item.isCurrentUser ? "home1-current-user" : ""
                    } ${item.rank <= 3 ? `home1-top-${item.rank}` : ""}`}
                  >
                    <div className="home1-rank-badge">
                      {item.rank <= 3 ? (
                        <svg viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                      ) : (
                        <span>{item.rank}</span>
                      )}
                    </div>

                    <div className="home1-provider-info">
                      <h4 className="home1-provider-name">
                        {item.name}
                        {item.isCurrentUser && (
                          <span className="home1-you-badge">شما</span>
                        )}
                      </h4>
                      <div className="home1-provider-meta">
                        <span className="home1-rating">⭐ {item.rating}</span>
                        <span className="home1-separator">•</span>
                        <span className="home1-locations-count">
                          📍 {item.locations} لوکیشن
                        </span>
                        <span className="home1-separator">•</span>
                        <span className="home1-reviews-count">
                          💬 {item.reviews} نظر
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Suggestions Section */}
            <section className="home1-section-card home1-suggestions-section">
              <div className="home1-section-header">
                <div className="home1-section-title-wrapper">
                  <svg
                    className="home1-section-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path
                      d="M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48l2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48l2.83-2.83"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div>
                    <h2>پیشنهادات بهبود</h2>
                    <p className="home1-section-subtitle">
                      راهکارهایی برای افزایش کیفیت
                    </p>
                  </div>
                </div>
              </div>

              <div className="home1-suggestions-list">
                {suggestions.map((suggestion) => (
                  <div key={suggestion.id} className="home1-suggestion-card">
                    <div className="home1-suggestion-header">
                      <div className="home1-suggestion-title-row">
                        <h4>{suggestion.title}</h4>
                        <span
                          className="home1-priority-badge"
                          style={{
                            backgroundColor: getPriorityColor(
                              suggestion.priority
                            ),
                          }}
                        >
                          {getPriorityLabel(suggestion.priority)}
                        </span>
                      </div>
                      <p className="home1-suggestion-description">
                        {suggestion.description}
                      </p>
                    </div>

                    <div className="home1-suggestion-footer">
                      <div className="home1-suggestion-meta">
                        <span className="home1-impact-badge">
                          {suggestion.impact}
                        </span>
                        <span className="home1-time-badge">
                          ⏱ {suggestion.estimatedTime}
                        </span>
                      </div>
                      <button className="home1-btn-apply">اعمال</button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* My Locations Section */}
          <section className="home1-section-card home1-locations-section">
            <div className="home1-section-header">
              <div className="home1-section-title-wrapper">
                <svg
                  className="home1-section-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                >
                  <path
                    d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="12" cy="10" r="3" strokeWidth="2" />
                </svg>
                <h2>لوکیشن‌های من</h2>
              </div>
              <button
                className="home1-btn-add-location"
                onClick={() => navigate("/create-location")}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                >
                  <path
                    d="M10 5v10M5 10h10"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
                افزودن لوکیشن جدید
              </button>
            </div>

            {myLocations.length === 0 ? (
              <div className="home1-empty-locations">
                <svg
                  className="home1-empty-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                >
                  <path
                    d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="12" cy="10" r="3" strokeWidth="2" />
                </svg>
                <h3>هنوز لوکیشنی ثبت نکرده‌اید</h3>
                <p>برای شروع، اولین لوکیشن خود را اضافه کنید</p>
                <button
                  className="home1-btn-primary"
                  onClick={() => navigate("/create-location")}
                >
                  افزودن اولین لوکیشن
                </button>
              </div>
            ) : (
              <div className="home1-locations-grid">
                {myLocations.map((location) => (
                  <div key={location.id} className="home1-location-card">
                    <div className="home1-location-image-wrapper">
                      {location.media && location.media.length > 0 ? (
                        <img
                          src={location.media[0].thumbnail || location.media[0].url}
                          alt={location.name}
                          className="home1-location-image"
                        />
                      ) : (
                        <div className="home1-location-image-placeholder">
                          <svg
                            width="48"
                            height="48"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                          >
                            <path
                              d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <circle cx="12" cy="10" r="3" strokeWidth="2" />
                          </svg>
                        </div>
                      )}
                      <span
                        className={`home1-status-badge ${getStatusClass(
                          location.status
                        )}`}
                      >
                        {getStatusLabel(location.status)}
                      </span>
                    </div>

                    <div className="home1-location-content">
                      <div className="home1-location-header">
                        <h3 className="home1-location-name">{location.name}</h3>
                        <span className="home1-location-category">
                          {location.category || "عمومی"}
                        </span>
                      </div>

                      <div className="home1-location-stats">
                        {location.satisfaction_rate && (
                          <div className="home1-stat">
                            <svg
                              className="home1-stat-icon"
                              viewBox="0 0 24 24"
                              fill="currentColor"
                            >
                              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                            </svg>
                            <span>{location.satisfaction_rate}%</span>
                          </div>
                        )}
                        <div className="home1-stat">
                          <svg
                            className="home1-stat-icon"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                          >
                            <path
                              d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                          <span>{location.reviews_count || 0} نظر</span>
                        </div>
                      </div>

                      <div className="home1-location-actions">
                        <button
                          className="home1-btn-action home1-btn-edit"
                          onClick={() => handleEditLocation(location.id)}
                        >
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                          >
                            <path
                              d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <path
                              d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                          ویرایش
                        </button>
                        <button
                          className="home1-btn-action home1-btn-view"
                          onClick={() => handleViewLocation(location.id)}
                        >
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                          >
                            <path
                              d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <circle cx="12" cy="12" r="3" strokeWidth="2" />
                          </svg>
                          مشاهده
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Home1;
