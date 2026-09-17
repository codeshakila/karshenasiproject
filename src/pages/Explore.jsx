// src/pages/Explore.jsx
import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Layout/Header";
import Footer from "../components/Layout/Footer";
import locationService from "../services/locationService";
import authService from "../services/authService";
import { getFriendlyErrorMessage } from "../services/apiClient";
import '../styles/explore.css';

const FILTERS = [
  {
    key: "all",
    label: "همه",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <rect x="3" y="3" width="7" height="7" rx="1"></rect>
        <rect x="14" y="3" width="7" height="7" rx="1"></rect>
        <rect x="14" y="14" width="7" height="7" rx="1"></rect>
        <rect x="3" y="14" width="7" height="7" rx="1"></rect>
      </svg>
    ),
  },
  {
    key: "nearest",
    label: "نزدیک‌ترین‌ها",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <circle cx="12" cy="12" r="3"></circle>
        <path d="M12 2v3M12 19v3M2 12h3M19 12h3"></path>
        <path d="M4.93 4.93l2.12 2.12M16.95 16.95l2.12 2.12M4.93 19.07l2.12-2.12M16.95 7.05l2.12-2.12"></path>
      </svg>
    ),
  },
  {
    key: "discount",
    label: "تخفیف‌دارترین‌ها",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path>
        <line x1="7" y1="7" x2="7.01" y2="7"></line>
      </svg>
    ),
  },
  {
    key: "popular",
    label: "محبوب‌ترین‌ها",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
      </svg>
    ),
  },
  {
    key: "newest",
    label: "جدیدترین‌ها",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <circle cx="12" cy="12" r="10"></circle>
        <polyline points="12 6 12 12 16 14"></polyline>
      </svg>
    ),
  },
  {
    key: "top_rated",
    label: "بالاترین رضایت",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
        <polyline points="17 6 23 6 23 12"></polyline>
      </svg>
    ),
  },
];

const Explore = () => {
  const navigate = useNavigate();
  const [allMedia, setAllMedia] = useState([]);
  const [mediaItems, setMediaItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMediaId, setSelectedMediaId] = useState(null);
  const [filter, setFilter] = useState("all");
  const [hoveredItem, setHoveredItem] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [visitedIds, setVisitedIds] = useState(new Set());
  const [activeMediaType, setActiveMediaType] = useState("all"); // 'all' | 'image' | 'video'
  const filterBarRef = useRef(null);

  const selectedMedia = allMedia.find((item) => item.id === selectedMediaId);

  // ─── Auth check ────────────────────────────────────────────────────────────
  // ─── Fetch ──────────────────────────────────────────────────────────────────
  useEffect(() => {
    fetchMediaContent();
  }, []);

  useEffect(() => {
    if (selectedMedia?.id) {
      if (!authService.isAuthenticated()) return;
      locationService.increaseMediaView(selectedMedia.id).catch((error) => {
        setErrorMessage(
          getFriendlyErrorMessage(
            error,
            "ثبت بازدید انجام نشد، اما می‌توانید همچنان محتوا را مشاهده کنید."
          )
        );
      });
    }
  }, [selectedMedia?.id]);

  const fetchMediaContent = async () => {
    try {
      setLoading(true);
      const locations = await locationService.getAllLocation();
      const media = locations.flatMap((location) =>
        (location.media || []).map((item) => ({
          id: item.id,
          type: item.type,
          url: item.url,
          thumbnail: item.thumbnail || item.url,
          locationId: location.id,
          locationName: location.name,
          locationAddress: location.address,
          likes: item.likes,
          views: item.views,
          rating: location.satisfaction_rate,
          isVerified: location.verified,
          uploadDate: item.uploaded_at,
          isLiked: item.is_liked || false,
          distance: location.distance || null,
          discount: location.discount || 0,
        }))
      );
      setAllMedia(media);
      setMediaItems(media);
    } catch (error) {
      setErrorMessage(
        getFriendlyErrorMessage(
          error,
          "دریافت محتوا انجام نشد. اتصال به سرور و وضعیت ورود را بررسی کنید."
        )
      );
      console.error("Error fetching media:", error);
    } finally {
      setLoading(false);
    }
  };

  // ─── Filter & sort logic ────────────────────────────────────────────────────
  useEffect(() => {
    let result = [...allMedia];

    // media type filter
    if (activeMediaType === "image") result = result.filter((i) => i.type === "image");
    if (activeMediaType === "video") result = result.filter((i) => i.type === "video");

    // category sort/filter
    switch (filter) {
      case "nearest":
        result = result.filter((i) => i.distance !== null).sort((a, b) => a.distance - b.distance);
        break;
      case "discount":
        result = result.filter((i) => i.discount > 0).sort((a, b) => b.discount - a.discount);
        break;
      case "popular":
        result = result.sort((a, b) => b.likes - a.likes);
        break;
      case "newest":
        result = result.sort((a, b) => new Date(b.uploadDate) - new Date(a.uploadDate));
        break;
      case "top_rated":
        result = result.filter((i) => i.rating).sort((a, b) => b.rating - a.rating);
        break;
      default:
        break;
    }

    setMediaItems(result);
  }, [filter, activeMediaType, allMedia]);

  // ─── Handlers ───────────────────────────────────────────────────────────────
  const requireAuthForAction = (actionName) => {
    if (authService.isAuthenticated()) return true;

    navigate(`/login?next=${encodeURIComponent("/explore")}`, {
      state: {
        authMessage: `برای ${actionName} ابتدا وارد حساب کاربری خود شوید.`,
      },
    });
    return false;
  };

  const handleAddToVisited = async (locationId) => {
    if (!requireAuthForAction("ثبت مکان‌های بازدیدشده")) return;

    try {
      setErrorMessage("");
      await locationService.addToVisitedLocations(locationId);
      setVisitedIds((prev) => new Set([...prev, locationId]));
    } catch (error) {
      setErrorMessage(
        getFriendlyErrorMessage(
          error,
          "افزودن مکان به بازدیدها انجام نشد. برای این کار باید وارد حساب کاربری باشید."
        )
      );
      console.error(error);
    }
  };

  const handleLike = async (mediaId) => {
    if (!requireAuthForAction("لایک‌کردن محتوا")) return;

    setAllMedia((prev) =>
      prev.map((item) =>
        item.id === mediaId
          ? { ...item, likes: item.isLiked ? item.likes - 1 : item.likes + 1, isLiked: !item.isLiked }
          : item
      )
    );
    try {
      setErrorMessage("");
      const res = await locationService.toggleLike(mediaId);
      setAllMedia((prev) =>
        prev.map((item) =>
          item.id === mediaId ? { ...item, likes: res.likes, isLiked: res.liked } : item
        )
      );
    } catch (error) {
      setErrorMessage(
        getFriendlyErrorMessage(
          error,
          "تغییر وضعیت لایک انجام نشد. برای لایک‌کردن باید وارد حساب کاربری باشید."
        )
      );
      setAllMedia((prev) =>
        prev.map((item) =>
          item.id === mediaId
            ? { ...item, likes: item.isLiked ? item.likes - 1 : item.likes + 1, isLiked: !item.isLiked }
            : item
        )
      );
    }
  };

  const closeModal = () => setSelectedMediaId(null);

  // ─── Loading ────────────────────────────────────────────────────────────────
  if (loading) {
    return (
      <div className="page-container">
        <Header />
        <div className="explore-loading">
          <div className="spinner-ring">
            <div></div><div></div><div></div><div></div>
          </div>
          <p>در حال بارگذاری محتوا...</p>
        </div>
        <Footer />
      </div>
    );
  }

  // ─── Render ──────────────────────────────────────────────────────────────────
  return (
    <div className="page-container">
      <Header />

      {/* ── Hero Banner ── */}
      <div className="explore-hero">
        <div className="hero-bg-orb orb-1"></div>
        <div className="hero-bg-orb orb-2"></div>
        <div className="hero-bg-orb orb-3"></div>
        <div className="hero-content">
          <span className="hero-eyebrow">کشف کن</span>
          <h1 className="hero-title">
            بهترین مکان‌های
            <span className="hero-accent"> مشهد</span>
          </h1>
          <p className="hero-subtitle">لحظات زیبا از تفریح‌گاه‌های شهر را کشف کن</p>

          {/* Media type pills */}
          <div className="media-type-pills">
            {[
              { key: "all", label: "همه محتوا" },
              { key: "image", label: "📷 عکس‌ها" },
              { key: "video", label: "🎬 ویدئوها" },
            ].map((t) => (
              <button
                key={t.key}
                className={`media-pill ${activeMediaType === t.key ? "active" : ""}`}
                onClick={() => setActiveMediaType(t.key)}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {errorMessage && (
        <div className="global-error-message" role="alert">
          {errorMessage}
        </div>
      )}

      <div className="explore-container">
        {/* ── Category Filter Bar ── */}
        <div className="filter-bar-wrapper" ref={filterBarRef}>
          <div className="explore-filters">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                className={`filter-tab ${filter === f.key ? "active" : ""}`}
                onClick={() => setFilter(f.key)}
              >
                {f.icon}
                <span>{f.label}</span>
                {filter === f.key && <span className="filter-dot"></span>}
              </button>
            ))}
          </div>
        </div>

        {/* ── Stats Row ── */}
        <div className="explore-stats-row">
          <span className="stats-count">
            <strong>{mediaItems.length}</strong> مورد یافت شد
          </span>
          {filter !== "all" && (
            <button className="clear-filter-btn" onClick={() => { setFilter("all"); setActiveMediaType("all"); }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
              حذف فیلتر
            </button>
          )}
        </div>

        {/* ── Media Grid ── */}
        {mediaItems.length > 0 ? (
          <div className="explore-grid">
            {mediaItems.map((media, idx) => (
              <div
                key={media.id}
                className="media-card"
                style={{ "--card-delay": `${idx * 40}ms` }}
                onMouseEnter={() => setHoveredItem(media.id)}
                onMouseLeave={() => setHoveredItem(null)}
              >
                {/* Thumbnail */}
                <div
                  className="media-thumbnail"
                  onClick={() => setSelectedMediaId(media.id)}
                >
                  {/* Discount badge */}
                  {media.discount > 0 && (
                    <div className="badge-discount">٪{media.discount} تخفیف</div>
                  )}

                  {/* Media type badge */}
                  <div className={`badge-type ${media.type}`}>
                    {media.type === "video" ? (
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="white">
                        <polygon points="5 3 19 12 5 21 5 3"></polygon>
                      </svg>
                    ) : (
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                        <rect x="3" y="3" width="18" height="18" rx="2"></rect>
                        <circle cx="8.5" cy="8.5" r="1.5" fill="white" stroke="none"></circle>
                        <polyline points="21 15 16 10 5 21"></polyline>
                      </svg>
                    )}
                    {media.type === "video" ? "ویدئو" : "عکس"}
                  </div>

                  {/* Video play circle */}
                  {media.type === "video" && (
                    <div className="video-play-btn">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="white">
                        <polygon points="5 3 19 12 5 21 5 3"></polygon>
                      </svg>
                    </div>
                  )}

                  <img src={media.thumbnail} alt={media.locationName} loading="lazy" />

                  {/* Hover overlay */}
                  {hoveredItem === media.id && (
                    <div className="media-overlay">
                      <div className="overlay-stats">
                        <div className="stat-item">
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                          </svg>
                          {media.likes}
                        </div>
                        <div className="stat-item">
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                            <circle cx="12" cy="12" r="3"></circle>
                          </svg>
                          {media.views}
                        </div>
                        {media.rating && (
                          <div className="stat-item">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="gold">
                              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                            </svg>
                            {media.rating}٪
                          </div>
                        )}
                      </div>
                      <div className="overlay-cta">
                        <span>مشاهده جزئیات</span>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                          <line x1="5" y1="12" x2="19" y2="12"></line>
                          <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                      </div>
                    </div>
                  )}
                </div>

                {/* Card Info */}
                <div className="media-info">
                  <div className="location-name-row">
                    <h4>{media.locationName}</h4>
                    {media.isVerified && (
                      <span className="verified-chip" title="تأیید شده">
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="white">
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                      </span>
                    )}
                  </div>
                  <div className="location-address-mini">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                      <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                    {media.locationAddress}
                  </div>

                  {/* Mini stats */}
                  <div className="card-mini-stats">
                    <span>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="var(--color-primary)">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                      </svg>
                      {media.likes}
                    </span>
                    <span>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                        <circle cx="12" cy="12" r="3"></circle>
                      </svg>
                      {media.views}
                    </span>
                    {media.distance !== null && (
                      <span className="distance-chip">
                        📍 {media.distance} کیلومتر
                      </span>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="media-actions">
                  <button
                    className="action-btn primary"
                    onClick={() => navigate(`/locations/${media.locationId}`)}
                  >
                    مشاهده مکان
                  </button>
                  <button
                    className={`action-btn icon-btn ${media.isLiked ? "liked" : ""}`}
                    onClick={() => handleLike(media.id)}
                    title={media.isLiked ? "برداشتن لایک" : "لایک"}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill={media.isLiked ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                    </svg>
                  </button>
                  <button
                    className={`action-btn icon-btn ${visitedIds.has(media.locationId) ? "visited" : ""}`}
                    disabled={visitedIds.has(media.locationId)}
                    onClick={() => handleAddToVisited(media.locationId)}
                    title={visitedIds.has(media.locationId) ? "بازدید شده" : "افزودن به بازدیدها"}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill={visitedIds.has(media.locationId) ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"></path>
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="explore-empty">
            <div className="empty-icon">
              <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                <line x1="11" y1="8" x2="11" y2="14"></line>
                <line x1="8" y1="11" x2="14" y2="11"></line>
              </svg>
            </div>
            <h3>محتوایی پیدا نشد</h3>
            <p>با این فیلتر نتیجه‌ای وجود ندارد. فیلتر دیگری امتحان کن.</p>
            <button className="action-btn primary empty-cta" onClick={() => { setFilter("all"); setActiveMediaType("all"); }}>
              نمایش همه
            </button>
          </div>
        )}
      </div>

      {/* ── Modal ── */}
      {selectedMedia && (
        <div className="explore-modal" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            {/* Close */}
            <button className="modal-close-btn" onClick={closeModal}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>

            {/* Media */}
            <div className="modal-media-wrap">
              {selectedMedia.type === "video" ? (
                <video controls className="modal-media">
                  <source src={selectedMedia.url} type="video/mp4" />
                </video>
              ) : (
                <img src={selectedMedia.url} alt={selectedMedia.locationName} className="modal-media" />
              )}
            </div>

            {/* Sidebar */}
            <div className="modal-info-section">
              <div className="modal-header">
                <div className="modal-location-info">
                  <h2>{selectedMedia.locationName}</h2>
                  {selectedMedia.isVerified && (
                    <span className="verified-chip modal-verified" title="تأیید شده">
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="white">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                    </span>
                  )}
                </div>
                <div className="modal-location-address">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                  {selectedMedia.locationAddress}
                </div>
              </div>

              <div className="modal-stats">
                <div className="stat-box">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="var(--color-primary)" stroke="none">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                  </svg>
                  <div>
                    <strong>{selectedMedia.likes}</strong>
                    <span>لایک</span>
                  </div>
                </div>
                <div className="stat-box">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="2">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                    <circle cx="12" cy="12" r="3"></circle>
                  </svg>
                  <div>
                    <strong>{selectedMedia.views}</strong>
                    <span>بازدید</span>
                  </div>
                </div>
                {selectedMedia.rating && (
                  <div className="stat-box">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="gold" stroke="none">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                    </svg>
                    <div>
                      <strong>{selectedMedia.rating}٪</strong>
                      <span>رضایت کاربران</span>
                    </div>
                  </div>
                )}
                {selectedMedia.discount > 0 && (
                  <div className="stat-box discount-stat">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2">
                      <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path>
                      <line x1="7" y1="7" x2="7.01" y2="7"></line>
                    </svg>
                    <div>
                      <strong>٪{selectedMedia.discount}</strong>
                      <span>تخفیف فعال</span>
                    </div>
                  </div>
                )}
              </div>

              <div className="modal-actions">
                <button
                  className="action-btn primary"
                  onClick={() => navigate(`/locations/${selectedMedia.locationId}`)}
                >
                  مشاهده مکان
                </button>
                <button
                  className={`action-btn secondary ${selectedMedia.isLiked ? "liked" : ""}`}
                  onClick={() => handleLike(selectedMedia.id)}
                >
                  {selectedMedia.isLiked ? "❤️ لایک شده" : "🤍 لایک کن"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default Explore;
