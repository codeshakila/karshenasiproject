// src/pages/Explore.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Layout/Header";
import Footer from "../components/Layout/Footer";
import locationService from "../services/locationService";
import '../styles/explore.css';

const Explore = () => {
  const navigate = useNavigate();
  const [mediaItems, setMediaItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMediaId, setSelectedMediaId] = useState(null);
  const [filter, setFilter] = useState("all");
  const [hoveredItem, setHoveredItem] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const selectedMedia = mediaItems.find((item) => item.id === selectedMediaId);

  useEffect(() => {
    const checkProviderAccess = async () => {
      try {
        // اعتبارسنجی توکن از سمت سرور
        await locationService.validateUser();
        setLoading(true);

        // بررسی user_type از localStorage
        const user_type = localStorage.getItem("user_type");
        if (user_type == "serviceprovider") {
          setErrorMessage("شما دسترسی به این بخش ندارید");
          navigate("/home1");
          return;
        } else if (user_type != "serviceuser") {
          navigate("/landing");
        }

        // اگر هر دو شرط برقرار بود، کاربر می‌تواند به صفحه دسترسی داشته باشد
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
    fetchMediaContent();
  }, [filter]);
  useEffect(() => {
    if (selectedMedia) {
      locationService.increaseMediaView(selectedMedia.id);
    }
  }, [selectedMedia]);
  useEffect(() => {
    if (selectedMedia?.id) {
      locationService.increaseMediaView(selectedMedia.id);
    }
  }, [selectedMedia?.id]);

  const [visitedIds, setVisitedIds] = useState(new Set());

  const handleAddToVisited = async (locationId) => {
    try {
      const response = await locationService.addToVisitedLocations(locationId);
      // آپدیت فوری UI
      setVisitedIds((prev) => new Set([...prev, locationId]));
    } catch (error) {
      console.error(error);
    }
  };

  const fetchMediaContent = async () => {
    try {
      setLoading(true);

      // دریافت همه لوکیشن‌ها از API
      const locations = await locationService.getAllLocation();

      // تبدیل locations به آیتم‌های مدیا
      let media = locations.flatMap((location) =>
        (location.media || []).map((item) => ({
          id: item.id,
          type: item.type, // 'image' or 'video'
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
          isLiked: item.is_liked || false, // 👈 preserve backend field
        }))
      );

      // اعمال فیلتر بر اساس state
      if (filter === "image") {
        media = media.filter((item) => item.type === "image");
      } else if (filter === "video") {
        media = media.filter((item) => item.type === "video");
      } else if (filter === "likes") {
        media = media.filter((item) => item.isLiked === true);
      }
      // اگر filter === "all" هیچ فیلتری اعمال نمی‌شود

      setMediaItems(media);
    } catch (error) {
      console.error("Error fetching media:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleMediaClick = (media) => {
    setSelectedMediaId(media.id);
  };

  const closeModal = () => {
    setSelectedMediaId(null);
  };

  const handleLocationClick = (locationId) => {
    navigate(`/locations/${locationId}`);
  };

  // Filtering logic
  const filteredMedia = mediaItems.filter((item) => {
    if (filter === "all") return true;
    if (filter === "image") return item.type === "image";
    if (filter === "video") return item.type === "video";
    if (filter === "likes") return item.isLiked === true; // only liked items
    return true;
  });

  if (loading) {
    return (
      <div className="page-container">
        <Header />
        <div className="explore-loading">
          <div className="spinner-large"></div>
          <p>در حال بارگذاری...</p>
        </div>
        <Footer />
      </div>
    );
  }

  const handleLike = async (mediaId) => {
    setMediaItems((prev) =>
      prev.map((item) =>
        item.id === mediaId
          ? {
              ...item,
              likes: item.isLiked ? item.likes - 1 : item.likes + 1,
              isLiked: !item.isLiked,
            }
          : item
      )
    );

    try {
      const res = await locationService.toggleLike(mediaId);
      // sync with backend response (source of truth)
      setMediaItems((prev) =>
        prev.map((item) =>
          item.id === mediaId
            ? {
                ...item,
                likes: res.likes,
                isLiked: res.liked,
              }
            : item
        )
      );
    } catch (error) {
      // rollback on error
      setMediaItems((prev) =>
        prev.map((item) =>
          item.id === mediaId
            ? {
                ...item,
                likes: item.isLiked ? item.likes - 1 : item.likes + 1,
                isLiked: !item.isLiked,
              }
            : item
        )
      );
    }
  };

  return (
    <div className="page-container">
      <Header />

      <div className="explore-container">
        {/* Header Section */}
        <div className="explore-header">
          <div className="explore-title-section">
            <h1>اکسپلور</h1>
            <p>لحظات زیبا از مکان‌های تفریحی مشهد</p>
          </div>

          {/* Filter Tabs */}
          <div className="explore-filters">
            <button
              className={`filter-tab ${filter === "all" ? "active" : ""}`}
              onClick={() => setFilter("all")}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
              >
                <rect x="3" y="3" width="7" height="7"></rect>
                <rect x="14" y="3" width="7" height="7"></rect>
                <rect x="14" y="14" width="7" height="7"></rect>
                <rect x="3" y="14" width="7" height="7"></rect>
              </svg>
              همه
            </button>
            <button
              className={`filter-tab ${filter === "image" ? "active" : ""}`}
              onClick={() => setFilter("image")}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
              >
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                <circle cx="8.5" cy="8.5" r="1.5"></circle>
                <polyline points="21 15 16 10 5 21"></polyline>
              </svg>
              عکس‌ها
            </button>
            <button
              className={`filter-tab ${filter === "video" ? "active" : ""}`}
              onClick={() => setFilter("video")}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
              >
                <polygon points="23 7 16 12 23 17 23 7"></polygon>
                <rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect>
              </svg>
              ویدئوها
            </button>
            <button
              className={`filter-tab ${filter === "likes" ? "active" : ""}`}
              onClick={() => setFilter("likes")}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
              >
                <path
                  d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 
                        7.78l1.06 1.06L12 21.23l7.78-7.78 
                        1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
                ></path>
              </svg>
              پسندیده‌ها
            </button>
          </div>
        </div>

        {/* Media Grid */}
        <div className="explore-grid">
          {filteredMedia.map((media) => (
            <div key={media.id} className="media-card">
              {/* Thumbnail */}
              <div className="media-thumbnail">
                {media.type === "video" && (
                  <div className="video-indicator">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="white"
                    >
                      <polygon points="5 3 19 12 5 21 5 3"></polygon>
                    </svg>
                  </div>
                )}
                <img src={media.thumbnail} alt={media.locationName} />

                {/* Hover Overlay */}
                {hoveredItem === media.id && (
                  <div className="media-overlay">
                    <div className="overlay-stats">
                      <div className="stat-item">
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="white"
                        >
                          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                        </svg>
                        <span>{media.likes}</span>
                      </div>
                      <div className="stat-item">
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="white"
                        >
                          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                          <circle cx="12" cy="12" r="3"></circle>
                        </svg>
                        <span>{media.views}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Location Info */}
              <div className="media-info">
                <div className="location-name-section">
                  <h4>{media.locationName}</h4>
                  {media.isVerified && (
                    <svg
                      className="verified-icon"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="#3b82f6"
                    >
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  )}
                </div>
                <div className="location-address-mini">
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                  <span>{media.locationAddress}</span>
                </div>
              </div>

              <div className="media-actions">
                <button
                  className="action-btn primary"
                  onClick={() => handleLocationClick(media.locationId)}
                >
                  مشاهده مکان
                </button>
                <button
                  className={`action-btn secondary ${
                    media.isLiked ? "liked" : ""
                  }`}
                  onClick={() => handleLike(media.id)}
                >
                  ❤️ {media.likes}
                </button>
                <button
                  className="action-btn secondary"
                  disabled={visitedIds.has(media.id)}
                  onClick={() => handleAddToVisited(media.id)}
                >
                  {visitedIds.has(media.id)
                    ? "بازدید شده"
                    : "افزودن به بازدید شده‌ها"}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredMedia.length === 0 && (
          <div className="explore-empty">
            <svg
              width="80"
              height="80"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
            >
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
              <circle cx="8.5" cy="8.5" r="1.5"></circle>
              <polyline points="21 15 16 10 5 21"></polyline>
            </svg>
            <h3>محتوایی یافت نشد</h3>
            <p>در حال حاضر محتوایی برای نمایش وجود ندارد</p>
          </div>
        )}
      </div>

      {/* Modal for viewing media */}
      {selectedMedia && (
        <div className="explore-modal" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            {/* Media Display */}
            {selectedMedia.type === "video" ? (
              <video controls className="modal-media">
                <source src={selectedMedia.url} type="video/mp4" />
              </video>
            ) : (
              <img
                src={selectedMedia.url}
                alt={selectedMedia.locationName}
                className="modal-media"
              />
            )}

            {/* Info Section */}
            <div className="modal-info-section">
              <div className="modal-header">
                <div className="modal-location-info">
                  <h2>{selectedMedia.locationName}</h2>
                  {selectedMedia.isVerified && (
                    <svg
                      className="verified-badge"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="#3b82f6"
                    >
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  )}
                </div>

                <div className="modal-location-address">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                  <span>{selectedMedia.locationAddress}</span>
                </div>
              </div>

              <div className="modal-stats">
                <div className="stat-box">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                  </svg>
                  <div>
                    <strong>{selectedMedia.likes}</strong>
                    <span>لایک</span>
                  </div>
                </div>

                <div className="stat-box">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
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
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="gold"
                      stroke="gold"
                    >
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                    </svg>
                    <div>
                      <strong>{selectedMedia.rating}%</strong>
                      <span>رضایت</span>
                    </div>
                  </div>
                )}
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
