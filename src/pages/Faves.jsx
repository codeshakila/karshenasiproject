// src/pages/Faves.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../components/Layout/Footer";
import locationService from "../services/locationService";
import { getFriendlyErrorMessage } from "../services/apiClient";
import "../styles/faves.css";

const formatFavesNumber = (value) =>
  new Intl.NumberFormat("fa-IR").format(Number(value) || 0);

const Faves = () => {
  const navigate = useNavigate();
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("recent");
  const [filterCategory, setFilterCategory] = useState("all");

  useEffect(() => {
    fetchFavorites();
  }, []);

  const fetchFavorites = async () => {
    try {
      setLoading(true);
      setError("");

      // دریافت پست‌هایی که کاربر لایک کرده است
      const data = await locationService.getLikedMedia();
      setFavorites(data);
    } catch (err) {
      setError(getFriendlyErrorMessage(err, "دریافت علاقه‌مندی‌ها انجام نشد. اتصال به سرور و وضعیت ورود را بررسی کنید."));
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveFavorite = async (mediaId) => {
    try {
      await locationService.toggleLike(mediaId);
      setFavorites((currentFavorites) =>
        currentFavorites.filter((favorite) => favorite.id !== mediaId)
      );
    } catch (err) {
      alert(getFriendlyErrorMessage(err, "حذف پست از علاقه‌مندی‌ها انجام نشد. لطفاً دوباره تلاش کنید."));
      console.error(err);
    }
  };

  const handleViewLocation = (locationId) => {
    navigate(`/locations/${locationId}`);
  };

  const handleGetDirections = (location) => {
    if (location.latitude && location.longitude) {
      window.open(
        `https://www.google.com/maps/dir/?api=1&destination=${location.latitude},${location.longitude}`,
        "_blank"
      );
    }
  };

  const handleShare = async (location) => {
    const shareData = {
      title: location.name,
      text: `${location.name} - مشهد گردی`,
      url: `${window.location.origin}/locations/${location.locationId}`,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        // Fallback: کپی لینک
        await navigator.clipboard.writeText(shareData.url);
        alert("لینک کپی شد!");
      }
    } catch (err) {
      alert(getFriendlyErrorMessage(err, "اشتراک‌گذاری انجام نشد. مجوز دسترسی به اشتراک‌گذاری را بررسی کنید."));
      console.error("خطا در اشتراک‌گذاری:", err);
    }
  };

  // فیلتر و مرتب‌سازی
  const getFilteredAndSortedFavorites = () => {
    let filtered = [...favorites];

    // فیلتر براساس جستجو
    if (searchQuery) {
      filtered = filtered.filter(
        (fav) =>
          (fav.name || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
          (fav.address || "").toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // فیلتر براساس دسته‌بندی
    if (filterCategory !== "all") {
      filtered = filtered.filter((fav) => fav.category === filterCategory);
    }

    // مرتب‌سازی
    switch (sortBy) {
      case "recent":
        filtered.sort(
          (a, b) => new Date(b.favorited_at) - new Date(a.favorited_at)
        );
        break;
      case "name":
        filtered.sort((a, b) => a.name.localeCompare(b.name, "fa"));
        break;
      case "rating":
        filtered.sort(
          (a, b) => (b.satisfaction_rate || 0) - (a.satisfaction_rate || 0)
        );
        break;
      default:
        break;
    }

    return filtered;
  };

  const filteredFavorites = getFilteredAndSortedFavorites();

  // دریافت دسته‌بندی‌های یونیک
  const categories = [...new Set(favorites.map((fav) => fav.category))].filter(
    Boolean
  );

  const renderBackButton = () => (
    <div className="faves-page-topbar">
      <button
        type="button"
        className="faves-back-button"
        onClick={() => navigate(-1)}
        aria-label="بازگشت به صفحه قبل"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M19 12H5M12 19l-7-7 7-7" />
        </svg>
      </button>
    </div>
  );

  if (loading) {
    return (
      <div className="faves-page">
        <div className="faves-container faves-loading-container">
          {renderBackButton()}
          <div className="faves-loading">
            <div className="heart-loader">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </div>
            <p>در حال بارگذاری...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="faves-page">
      <div className="faves-container">
        {renderBackButton()}

        {/* Header Section */}
        <div className="faves-header">
          <div className="header-content">
            <div className="header-title-section">
              <span className="faves-eyebrow">انتخاب‌های ذخیره‌شده</span>
              <h1 className="faves-title">
                <svg
                  className="heart-icon"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
                علاقه‌مندی‌های من
              </h1>
              <p className="faves-subtitle">
                مکان‌هایی که دوست داشتی، همیشه همین‌جا در دسترس‌اند.
              </p>
            </div>
            <div className="faves-count-badge" aria-label={`${favorites.length} علاقه‌مندی`}>
              <strong>{formatFavesNumber(favorites.length)}</strong>
              <span>علاقه‌مندی</span>
            </div>
          </div>

          {/* Search and Filters */}
          {favorites.length > 0 && (
            <div className="faves-controls">
              <div className="search-box">
                <svg
                  className="search-icon"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                >
                  <circle cx="11" cy="11" r="8" strokeWidth="2" />
                  <path
                    d="m21 21-4.35-4.35"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
                <input
                  type="text"
                  placeholder="جستجو در علاقه‌مندی‌ها..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="search-input"
                />
                {searchQuery && (
                  <button
                    className="clear-search"
                    onClick={() => setSearchQuery("")}
                    type="button"
                    aria-label="پاک کردن جستجو"
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                    >
                      <line x1="18" y1="6" x2="6" y2="18" strokeWidth="2" />
                      <line x1="6" y1="6" x2="18" y2="18" strokeWidth="2" />
                    </svg>
                  </button>
                )}
              </div>

              <div className="filters-row">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="filter-select"
                  aria-label="مرتب‌سازی علاقه‌مندی‌ها"
                >
                  <option value="recent">جدیدترین</option>
                  <option value="name">نام</option>
                  <option value="rating">امتیاز</option>
                </select>

                {categories.length > 0 && (
                  <select
                    value={filterCategory}
                    onChange={(e) => setFilterCategory(e.target.value)}
                    className="filter-select"
                    aria-label="فیلتر دسته‌بندی"
                  >
                    <option value="all">همه دسته‌ها</option>
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Error Message */}
        {error && (
          <div className="faves-error">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
            >
              <circle cx="12" cy="12" r="10" strokeWidth="2" />
              <line x1="12" y1="8" x2="12" y2="12" strokeWidth="2" />
              <line x1="12" y1="16" x2="12.01" y2="16" strokeWidth="2" />
            </svg>
            <p>{error}</p>
          </div>
        )}

        {/* Favorites Grid */}
        {filteredFavorites.length === 0 ? (
          <div className="empty-faves">
            <div className="empty-icon-wrapper">
              <svg
                className="empty-heart"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
              >
                <path
                  d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                  strokeWidth="2"
                />
              </svg>
            </div>
            <h3>هنوز پستی به علاقه‌مندی‌ها اضافه نکرده‌اید</h3>
            <p>پست‌های مورد علاقه خود را با کلیک بر روی قلب ذخیره کنید</p>
            <button
              className="btn-explore"
              onClick={() => navigate("/explore")}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
              >
                <circle cx="12" cy="10" r="3" strokeWidth="2" />
                <path
                  d="M12 21.7C17.3 17 20 13 20 10a8 8 0 1 0-16 0c0 3 2.7 7 8 11.7z"
                  strokeWidth="2"
                />
              </svg>
              کشف مکان‌ها
            </button>
          </div>
        ) : (
          <div className="faves-grid">
            {filteredFavorites.map((location, index) => (
              <div
                key={location.id}
                className="fave-card"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Card Image */}
                <div className="fave-image-wrapper">
                  {location.image ? (
                    <img
                      src={location.image}
                      alt={location.name}
                      className="fave-image"
                    />
                  ) : location.type === "video" && location.url ? (
                    <video
                      src={location.url}
                      className="fave-image"
                      muted
                      playsInline
                    />
                  ) : (
                    <div className="fave-placeholder">
                      <svg
                        width="48"
                        height="48"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                      >
                        <circle cx="12" cy="10" r="3" strokeWidth="2" />
                        <path
                          d="M12 21.7C17.3 17 20 13 20 10a8 8 0 1 0-16 0c0 3 2.7 7 8 11.7z"
                          strokeWidth="2"
                        />
                      </svg>
                    </div>
                  )}

                  <button
                    className="favorite-toggle active"
                    onClick={() => handleRemoveFavorite(location.id)}
                    title="حذف از علاقه‌مندی‌ها"
                    type="button"
                    aria-label={`حذف ${location.name || "پست"} از علاقه‌مندی‌ها`}
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                  </button>

                  {location.status && (
                    <span className={`status-badge ${location.status}`}>
                      {location.status === "open"
                        ? "باز"
                        : location.status === "closed"
                        ? "بسته"
                        : location.status === "busy"
                        ? "شلوغ"
                        : "در حال تعمیر"}
                    </span>
                  )}
                </div>

                {/* Card Content */}
                <div className="fave-content">
                  <div className="fave-header-info">
                    <h3 className="fave-name">{location.name}</h3>
                    {location.category && (
                      <span className="fave-category">{location.category}</span>
                    )}
                    {!location.category && (
                      <span className="fave-category">
                        {location.type === "video" ? "ویدئو" : "عکس"}
                      </span>
                    )}
                  </div>

                  {location.address && (
                    <div className="fave-detail">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                      >
                        <circle cx="12" cy="10" r="3" strokeWidth="2" />
                        <path
                          d="M12 21.7C17.3 17 20 13 20 10a8 8 0 1 0-16 0c0 3 2.7 7 8 11.7z"
                          strokeWidth="2"
                        />
                      </svg>
                      <span>{location.address}</span>
                    </div>
                  )}

                  {/* Rating & Stats */}
                  <div className="fave-stats">
                    {location.satisfaction_rate && (
                      <div className="stat-item rating">
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                        <span>{location.satisfaction_rate}%</span>
                      </div>
                    )}
                    {location.likes !== undefined && (
                      <div className="stat-item cost">
                        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                        </svg>
                        <span>{formatFavesNumber(location.likes)}</span>
                      </div>
                    )}
                    {location.views !== undefined && (
                      <div className="stat-item cost">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                          <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z" strokeWidth="2" />
                          <circle cx="12" cy="12" r="3" strokeWidth="2" />
                        </svg>
                        <span>{formatFavesNumber(location.views)}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Actions */}
                <div className="fave-actions">
                  <button
                    className="fave-action-btn primary"
                    onClick={() => handleViewLocation(location.locationId)}
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                    >
                      <path
                        d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"
                        strokeWidth="2"
                      />
                      <circle cx="12" cy="12" r="3" strokeWidth="2" />
                    </svg>
                    مشاهده
                  </button>
                  <button
                    className="fave-action-btn secondary"
                    onClick={() => handleGetDirections(location)}
                    title="مسیریابی"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                    >
                      <polygon
                        points="3 11 22 2 13 21 11 13 3 11"
                        strokeWidth="2"
                      />
                    </svg>
                  </button>
                  <button
                    className="fave-action-btn secondary"
                    onClick={() => handleShare(location)}
                    title="اشتراک‌گذاری"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                    >
                      <circle cx="18" cy="5" r="3" strokeWidth="2" />
                      <circle cx="6" cy="12" r="3" strokeWidth="2" />
                      <circle cx="18" cy="19" r="3" strokeWidth="2" />
                      <line
                        x1="8.59"
                        y1="13.51"
                        x2="15.42"
                        y2="17.49"
                        strokeWidth="2"
                      />
                      <line
                        x1="15.41"
                        y1="6.51"
                        x2="8.59"
                        y2="10.49"
                        strokeWidth="2"
                      />
                    </svg>
                  </button>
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

export default Faves;
