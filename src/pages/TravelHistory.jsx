// src/pages/TravelHistory.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Layout/Header";
import Footer from "../components/Layout/Footer";
import locationService from "../services/locationService";
import { getFriendlyErrorMessage } from "../services/apiClient";
import "../styles/travelHistory.css";

const TravelHistory = () => {
  const navigate = useNavigate();
  const [travels, setTravels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [viewMode, setViewMode] = useState("timeline"); // timeline | grid | list
  const [filterPeriod, setFilterPeriod] = useState("all"); // all | week | month | year
  const [searchQuery, setSearchQuery] = useState("");
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetchTravelHistory();
  }, []);

  const fetchTravelHistory = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await locationService.getVisitedLocationSummaries();
      setTravels(data);
    } catch (err) {
      setError(getFriendlyErrorMessage(err, "دریافت تاریخچه سفرها انجام نشد. اتصال به سرور و وضعیت ورود را بررسی کنید."));
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const data = await locationService.getTravelStats();
      setStats(data);
    } catch (err) {
      setError(getFriendlyErrorMessage(err, "دریافت آمار سفرها انجام نشد. لطفاً دوباره تلاش کنید."));
      console.error("خطا در دریافت آمار سفرها:", err);
    }
  };

  const handleViewDetails = (travelId) => {
    navigate(`/travel/${travelId}`);
  };

  const handleAddReview = (locationId) => {
    navigate(`/locations/${locationId}?review=true`);
  };

  const handleRepeatVisit = (locationId) => {
    navigate(`/locations/${locationId}`);
  };

  const getFilteredTravels = () => {
    let filtered = [...travels];

    // فیلتر براساس جستجو
    if (searchQuery) {
      filtered = filtered.filter(
        (travel) =>
          travel.location_name
            .toLowerCase()
            .includes(searchQuery.toLowerCase()) ||
          travel.notes?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // فیلتر براساس زمان
    const now = new Date();
    if (filterPeriod !== "all") {
      filtered = filtered.filter((travel) => {
        const travelDate = new Date(travel.visited_at);
        const daysDiff = Math.floor((now - travelDate) / (1000 * 60 * 60 * 24));

        if (filterPeriod === "week") return daysDiff <= 7;
        if (filterPeriod === "month") return daysDiff <= 30;
        if (filterPeriod === "year") return daysDiff <= 365;
        return true;
      });
    }

    return filtered;
  };

  const filteredTravels = getFilteredTravels();

  // گروه‌بندی براساس تاریخ برای نمای تایم‌لاین
  const groupedByDate = filteredTravels.reduce((groups, travel) => {
    const date = new Date(travel.visited_at).toLocaleDateString("fa-IR", {
      year: "numeric",
      month: "long",
    });
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(travel);
    return groups;
  }, {});

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("fa-IR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const formatTime = (dateString) => {
    return new Date(dateString).toLocaleTimeString("fa-IR", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (loading) {
    return (
      <div className="travel-history-page">
        <Header />
        <div className="loading-state">
          <div className="compass-loader">
            <svg viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="45" className="compass-circle" />
              <path
                d="M50 15 L50 5 M50 95 L50 85 M15 50 L5 50 M95 50 L85 50"
                className="compass-marks"
              />
              <path d="M50 50 L50 20" className="compass-needle" />
            </svg>
          </div>
          <p>در حال بارگذاری سفرنامه...</p>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="travel-history-page">
      <Header />

      <main className="travel-history-content">
        <h2>تاریخچه سفرها</h2>

        {loading && <p>در حال بارگذاری...</p>}
        {error && <p style={{ color: "red" }}>{error}</p>}

        {!loading && !error && (
          <>
            {travels.length > 0 ? (
              <div className="travels-grid">
                {travels.map((loc) => (
                  <div key={loc.id} className="travel-card">
                    <div className="travel-image">
                      <img
                        src={loc.image || "/placeholder.jpg"}
                        alt={loc.name}
                      />
                      {loc.verified && (
                        <span className="verified-badge" aria-label="مکان تأیید شده">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                            <path d="m7 12 3 3 7-7" />
                          </svg>
                          <span>تأیید شده</span>
                        </span>
                      )}
                    </div>
                    <div className="travel-details">
                      <h4 className="travel-name">{loc.name}</h4>
                      <p className="travel-address">{loc.address}</p>
                      <div className="travel-meta">
                        <span className="satisfaction">
                          رضایت: {loc.satisfaction_rate ?? "نامشخص"}
                        </span>
                        {loc.visited_date && (
                          <span className="visited-date">
                            تاریخ بازدید: {loc.visited_date}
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
          </>
        )}
      </main>

      <Footer />
    </div>
  );

  //   <div className="travel-history-page">
  //     <Header />

  //     <div className="travel-history-container">
  //       {/* Hero Header with Stats */}
  //       <div className="history-hero">
  //         <div className="hero-background">
  //           <div className="animated-map"></div>
  //         </div>

  //         <div className="hero-content">
  //           <h1 className="hero-title">
  //             <svg className="title-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
  //               <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" strokeWidth="2"/>
  //               <polyline points="9 22 9 12 15 12 15 22" strokeWidth="2"/>
  //             </svg>
  //             سفرنامه من
  //           </h1>
  //           <p className="hero-subtitle">خاطرات سفرهای من، گام به گام</p>

  //           {stats && (
  //             <div className="stats-cards">
  //               <div className="stat-card">
  //                 <div className="stat-icon">
  //                   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
  //                     <circle cx="12" cy="10" r="3" strokeWidth="2"/>
  //                     <path d="M12 21.7C17.3 17 20 13 20 10a8 8 0 1 0-16 0c0 3 2.7 7 8 11.7z" strokeWidth="2"/>
  //                   </svg>
  //                 </div>
  //                 <div className="stat-info">
  //                   <span className="stat-value">{stats.total_visits || 0}</span>
  //                   <span className="stat-label">مکان بازدید شده</span>
  //                 </div>
  //               </div>

  //               <div className="stat-card">
  //                 <div className="stat-icon">
  //                   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
  //                     <path d="M12 2L2 7l10 5 10-5-10-5z" strokeWidth="2"/>
  //                     <path d="M2 17l10 5 10-5M2 12l10 5 10-5" strokeWidth="2"/>
  //                   </svg>
  //                 </div>
  //                 <div className="stat-info">
  //                   <span className="stat-value">{stats.total_cities || 0}</span>
  //                   <span className="stat-label">شهر</span>
  //                 </div>
  //               </div>

  //               <div className="stat-card">
  //                 <div className="stat-icon">
  //                   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
  //                     <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" strokeWidth="2"/>
  //                     <circle cx="12" cy="10" r="3" strokeWidth="2"/>
  //                   </svg>
  //                 </div>
  //                 <div className="stat-info">
  //                   <span className="stat-value">{stats.total_distance || 0}</span>
  //                   <span className="stat-label">کیلومتر مسافرت</span>
  //                 </div>
  //               </div>

  //               <div className="stat-card">
  //                 <div className="stat-icon">
  //                   <svg viewBox="0 0 24 24" fill="currentColor">
  //                     <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
  //                   </svg>
  //                 </div>
  //                 <div className="stat-info">
  //                   <span className="stat-value">{stats.favorite_location || 'ندارد'}</span>
  //                   <span className="stat-label">محبوب‌ترین مکان</span>
  //                 </div>
  //               </div>
  //             </div>
  //           )}
  //         </div>
  //       </div>

  //       {/* Controls */}
  //       <div className="history-controls">
  //         <div className="controls-section">
  //           <div className="search-wrapper">
  //             <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
  //               <circle cx="11" cy="11" r="8" strokeWidth="2"/>
  //               <path d="m21 21-4.35-4.35" strokeWidth="2"/>
  //             </svg>
  //             <input
  //               type="text"
  //               placeholder="جستجو در سفرها..."
  //               value={searchQuery}
  //               onChange={(e) => setSearchQuery(e.target.value)}
  //               className="search-input"
  //             />
  //           </div>

  //           <div className="filter-group">
  //             <button
  //               className={`filter-btn ${filterPeriod === 'all' ? 'active' : ''}`}
  //               onClick={() => setFilterPeriod('all')}
  //             >
  //               همه
  //             </button>
  //             <button
  //               className={`filter-btn ${filterPeriod === 'week' ? 'active' : ''}`}
  //               onClick={() => setFilterPeriod('week')}
  //             >
  //               هفته اخیر
  //             </button>
  //             <button
  //               className={`filter-btn ${filterPeriod === 'month' ? 'active' : ''}`}
  //               onClick={() => setFilterPeriod('month')}
  //             >
  //               ماه اخیر
  //             </button>
  //             <button
  //               className={`filter-btn ${filterPeriod === 'year' ? 'active' : ''}`}
  //               onClick={() => setFilterPeriod('year')}
  //             >
  //               سال اخیر
  //             </button>
  //           </div>
  //         </div>

  //         <div className="view-mode-toggle">
  //           <button
  //             className={`view-btn ${viewMode === 'timeline' ? 'active' : ''}`}
  //             onClick={() => setViewMode('timeline')}
  //             title="نمای تایم‌لاین"
  //           >
  //             <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
  //               <line x1="12" y1="2" x2="12" y2="22" strokeWidth="2"/>
  //               <circle cx="12" cy="6" r="3" strokeWidth="2"/>
  //               <circle cx="12" cy="12" r="3" strokeWidth="2"/>
  //               <circle cx="12" cy="18" r="3" strokeWidth="2"/>
  //             </svg>
  //           </button>
  //           <button
  //             className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
  //             onClick={() => setViewMode('grid')}
  //             title="نمای شبکه"
  //           >
  //             <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
  //               <rect x="3" y="3" width="7" height="7" strokeWidth="2"/>
  //               <rect x="14" y="3" width="7" height="7" strokeWidth="2"/>
  //               <rect x="3" y="14" width="7" height="7" strokeWidth="2"/>
  //               <rect x="14" y="14" width="7" height="7" strokeWidth="2"/>
  //             </svg>
  //           </button>
  //           <button
  //             className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
  //             onClick={() => setViewMode('list')}
  //             title="نمای لیست"
  //           >
  //             <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
  //               <line x1="8" y1="6" x2="21" y2="6" strokeWidth="2"/>
  //               <line x1="8" y1="12" x2="21" y2="12" strokeWidth="2"/>
  //               <line x1="8" y1="18" x2="21" y2="18" strokeWidth="2"/>
  //               <line x1="3" y1="6" x2="3.01" y2="6" strokeWidth="2"/>
  //               <line x1="3" y1="12" x2="3.01" y2="12" strokeWidth="2"/>
  //               <line x1="3" y1="18" x2="3.01" y2="18" strokeWidth="2"/>
  //             </svg>
  //           </button>
  //         </div>
  //       </div>

  //       {/* Error Message */}
  //       {error && (
  //         <div className="error-banner">
  //           <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
  //             <circle cx="12" cy="12" r="10" strokeWidth="2"/>
  //             <line x1="12" y1="8" x2="12" y2="12" strokeWidth="2"/>
  //             <line x1="12" y1="16" x2="12.01" y2="16" strokeWidth="2"/>
  //           </svg>
  //           <p>{error}</p>
  //         </div>
  //       )}

  //       {/* Empty State */}
  //       {filteredTravels.length === 0 ? (
  //         <div className="empty-history">
  //           <div className="empty-illustration">
  //             <svg viewBox="0 0 200 200" className="suitcase-icon">
  //               <rect x="50" y="80" width="100" height="80" rx="5" fill="#e0e7ff" stroke="#6366f1" strokeWidth="3"/>
  //               <rect x="85" y="60" width="30" height="20" rx="3" fill="#e0e7ff" stroke="#6366f1" strokeWidth="3"/>
  //               <line x1="100" y1="100" x2="100" y2="140" stroke="#6366f1" strokeWidth="3"/>
  //               <circle cx="100" cy="120" r="8" fill="#6366f1"/>
  //             </svg>
  //           </div>
  //           <h3>هنوز سفری ثبت نشده!</h3>
  //           <p>وقتی از مکان‌های مختلف بازدید کنید، تاریخچه سفرهایتان اینجا نمایش داده می‌شود</p>
  //           <button
  //             className="btn-start-journey"
  //             onClick={() => navigate('/locations')}
  //           >
  //             <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
  //               <circle cx="12" cy="10" r="3" strokeWidth="2"/>
  //               <path d="M12 21.7C17.3 17 20 13 20 10a8 8 0 1 0-16 0c0 3 2.7 7 8 11.7z" strokeWidth="2"/>
  //             </svg>
  //             شروع سفر جدید
  //           </button>
  //         </div>
  //       ) : (
  //         <>
  //           {/* Timeline View */}
  //           {viewMode === 'timeline' && (
  //             <div className="timeline-container">
  //               {Object.entries(groupedByDate).map(([date, items], index) => (
  //                 <div key={date} className="timeline-month-group" style={{ animationDelay: `${index * 0.1}s` }}>
  //                   <div className="month-header">
  //                     <span className="month-badge">{date}</span>
  //                     <div className="month-line"></div>
  //                   </div>

  //                   <div className="timeline-items">
  //                     {items.map((travel, idx) => (
  //                       <div key={travel.id} className="timeline-item" style={{ animationDelay: `${(index * 0.1) + (idx * 0.05)}s` }}>
  //                         <div className="timeline-marker">
  //                           <div className="marker-dot"></div>
  //                           <div className="marker-line"></div>
  //                         </div>

  //                         <div className="timeline-card">
  //                           <div className="card-header">
  //                             <div className="location-badge">
  //                               <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
  //                                 <circle cx="12" cy="10" r="3" strokeWidth="2"/>
  //                                 <path d="M12 21.7C17.3 17 20 13 20 10a8 8 0 1 0-16 0c0 3 2.7 7 8 11.7z" strokeWidth="2"/>
  //                               </svg>
  //                               <span>{travel.location_name}</span>
  //                             </div>
  //                             <span className="visit-time">{formatTime(travel.visited_at)}</span>
  //                           </div>

  //                           {travel.images && travel.images.length > 0 && (
  //                             <div className="travel-images">
  //                               {travel.images.slice(0, 3).map((img, i) => (
  //                                 <img key={i} src={img} alt={`Travel ${i + 1}`} className="travel-img" />
  //                               ))}
  //                               {travel.images.length > 3 && (
  //                                 <div className="more-images">+{travel.images.length - 3}</div>
  //                               )}
  //                             </div>
  //                           )}

  //                           {travel.notes && (
  //                             <p className="travel-notes">{travel.notes}</p>
  //                           )}

  //                           <div className="travel-meta">
  //                             {travel.duration && (
  //                               <div className="meta-item">
  //                                 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
  //                                   <circle cx="12" cy="12" r="10" strokeWidth="2"/>
  //                                   <polyline points="12 6 12 12 16 14" strokeWidth="2"/>
  //                                 </svg>
  //                                 <span>{travel.duration} ساعت</span>
  //                               </div>
  //                             )}
  //                             {travel.companions && (
  //                               <div className="meta-item">
  //                                 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
  //                                   <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" strokeWidth="2"/>
  //                                   <circle cx="9" cy="7" r="4" strokeWidth="2"/>
  //                                   <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" strokeWidth="2"/>
  //                                 </svg>
  //                                 <span>{travel.companions} نفر</span>
  //                               </div>
  //                             )}
  //                             {travel.rating && (
  //                               <div className="meta-item rating">
  //                                 <svg viewBox="0 0 24 24" fill="currentColor">
  //                                   <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
  //                                 </svg>
  //                                 <span>{travel.rating}/5</span>
  //                               </div>
  //                             )}
  //                           </div>

  //                           <div className="card-actions">
  //                             <button
  //                               className="action-btn primary"
  //                               onClick={() => handleViewDetails(travel.id)}
  //                             >
  //                               <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
  //                                 <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" strokeWidth="2"/>
  //                                 <circle cx="12" cy="12" r="3" strokeWidth="2"/>
  //                               </svg>
  //                               جزئیات
  //                             </button>
  //                             <button
  //                               className="action-btn secondary"
  //                               onClick={() => handleAddReview(travel.location_id)}
  //                             >
  //                               <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
  //                                 <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" strokeWidth="2"/>
  //                                 <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" strokeWidth="2"/>
  //                               </svg>
  //                               نظر
  //                             </button>
  //                             <button
  //                               className="action-btn secondary"
  //                               onClick={() => handleRepeatVisit(travel.location_id)}
  //                             >
  //                               <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
  //                                 <polyline points="23 4 23 10 17 10" strokeWidth="2"/>
  //                                 <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" strokeWidth="2"/>
  //                               </svg>
  //                               بازدید مجدد
  //                             </button>
  //                           </div>
  //                         </div>
  //                       </div>
  //                     ))}
  //                   </div>
  //                 </div>
  //               ))}
  //             </div>
  //           )}

  //           {/* Grid View */}
  //           {viewMode === 'grid' && (
  //             <div className="grid-container">
  //               {filteredTravels.map((travel, index) => (
  //                 <div key={travel.id} className="grid-card" style={{ animationDelay: `${index * 0.05}s` }}>
  //                   <div className="grid-card-image">
  //                     {travel.images && travel.images[0] ? (
  //                       <img src={travel.images[0]} alt={travel.location_name} />
  //                     ) : (
  //                       <div className="image-placeholder">
  //                         <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
  //                           <rect x="3" y="3" width="18" height="18" rx="2" strokeWidth="2"/>
  //                           <circle cx="8.5" cy="8.5" r="1.5" strokeWidth="2"/>
  //                           <polyline points="21 15 16 10 5 21" strokeWidth="2"/>
  //                         </svg>
  //                       </div>
  //                     )}
  //                     <div className="date-badge">{formatDate(travel.visited_at)}</div>
  //                   </div>

  //                   <div className="grid-card-content">
  //                     <h3 className="location-title">{travel.location_name}</h3>

  //                     {travel.notes && (
  //                       <p className="location-notes">{travel.notes.substring(0, 80)}...</p>
  //                     )}

  //                     <div className="grid-meta">
  //                       {travel.rating && (
  //                         <span className="rating-badge">
  //                           <svg viewBox="0 0 24 24" fill="currentColor">
  //                             <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
  //                           </svg>
  //                           {travel.rating}
  //                         </span>
  //                       )}
  //                       {travel.companions && (
  //                         <span className="companions-badge">{travel.companions} نفر</span>
  //                       )}
  //                     </div>

  //                     <button
  //                       className="view-detail-btn"
  //                       onClick={() => handleViewDetails(travel.id)}
  //                     >
  //                       مشاهده جزئیات
  //                       <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
  //                         <path d="M5 12h14M12 5l7 7-7 7" strokeWidth="2"/>
  //                       </svg>
  //                     </button>
  //                   </div>
  //                 </div>
  //               ))}
  //             </div>
  //           )}

  //           {/* List View */}
  //           {viewMode === 'list' && (
  //             <div className="list-container">
  //               {filteredTravels.map((travel, index) => (
  //                 <div key={travel.id} className="list-item" style={{ animationDelay: `${index * 0.03}s` }}>
  //                   <div className="list-item-thumbnail">
  //                     {travel.images && travel.images[0] ? (
  //                       <img src={travel.images[0]} alt={travel.location_name} />
  //                     ) : (
  //                       <div className="thumbnail-placeholder">
  //                         <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
  //                           <circle cx="12" cy="10" r="3" strokeWidth="2"/>
  //                           <path d="M12 21.7C17.3 17 20 13 20 10a8 8 0 1 0-16 0c0 3 2.7 7 8 11.7z" strokeWidth="2"/>
  //                         </svg>
  //                       </div>
  //                     )}
  //                   </div>

  //                   <div className="list-item-content">
  //                     <div className="list-header">
  //                       <h3>{travel.location_name}</h3>
  //                       <span className="list-date">{formatDate(travel.visited_at)}</span>
  //                     </div>

  //                     {travel.notes && (
  //                       <p className="list-notes">{travel.notes}</p>
  //                     )}

  //                     <div className="list-footer">
  //                       <div className="list-meta">
  //                         {travel.duration && <span>⏱️ {travel.duration} ساعت</span>}
  //                         {travel.companions && <span>👥 {travel.companions} نفر</span>}
  //                         {travel.rating && <span>⭐ {travel.rating}/5</span>}
  //                       </div>

  //                       <div className="list-actions">
  //                         <button onClick={() => handleViewDetails(travel.id)}>جزئیات</button>
  //                         <button onClick={() => handleAddReview(travel.location_id)}>نظر</button>
  //                       </div>
  //                     </div>
  //                   </div>
  //                 </div>
  //               ))}
  //             </div>
  //           )}
  //         </>
  //       )}
  //     </div>

  //     <Footer />
  //   </div>
  // );
};

export default TravelHistory;
