import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import locationService from "../services/locationService";
import authService from "../services/authService";
import apiRequest, { getFriendlyErrorMessage } from "../services/apiClient";
import "../styles/location.css";
import Header from "../components/Layout/Header";
import Header1 from "../components/Layout/Header1";

const LocationPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [location, setLocation] = useState(null);
  const [currentLocation, setCurrentLocation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [locationError, setLocationError] = useState(null);
  const [actionError, setActionError] = useState("");
  const [newComment, setNewComment] = useState("");
  const [replyText, setReplyText] = useState({});
  const [rate, setRate] = useState();
  const [rateSubmit, setRateSubmit] = useState(false);
  const isAuthenticated = authService.isAuthenticated();
  const currentUserType = isAuthenticated ? localStorage.getItem("user_type") : null;

  const fetchLocation = async () => {
    try {
      if (currentUserType === "serviceuser") {
        const rateL = await locationService.getRateOfLocationByUser(id);
        setRate(rateL.rate);
        setRateSubmit(rateL.rate === "");
      }
      var data;
      if(currentLocation == null){
        data = await locationService.getLocationDetails(id , null , null);
      }else{
        data = await locationService.getLocationDetails(id , currentLocation.latitude , currentLocation.longitude);
      }
      setLocation(data);
    } catch (err) {
      setError(getFriendlyErrorMessage(err, "دریافت اطلاعات مکان انجام نشد. شناسه مکان، اتصال به سرور و وضعیت دسترسی را بررسی کنید."));
    } finally {
      setLoading(false);
    }
  }

  const getCurrentLocation = async () => {
    try {
      if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCurrentLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      },
      (error) => {
        console.error("Error getting location:", error);
        setLocationError("دسترسی به موقعیت مکانی ممکن نیست؛ می‌توانید بدون آن ادامه دهید. مجوز مکان‌یابی مرورگر را بررسی کنید.");
      }
    );
  } else {
    setLocationError("مرورگر شما از مکان‌یابی پشتیبانی نمی‌کند؛ می‌توانید بدون موقعیت فعلی ادامه دهید.");
  }


    } catch (err) {
      setLocationError(getFriendlyErrorMessage(err, "دریافت موقعیت مکانی انجام نشد. مجوز مکان‌یابی مرورگر را بررسی کنید."));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
  getCurrentLocation();
}, [id, currentUserType]);

useEffect(() => {
  fetchLocation();
}, [id, currentUserType, currentLocation]);

  const handleAddComment = async () => {
    if (!newComment.trim()) return;
    try {
      setActionError("");
      const data = await apiRequest("/comment/", {
        method: "POST",
        body: {
          location_id: id,
          text: newComment,
        },
      });
      setLocation((prev) => ({
        ...prev,
        comments: [data, ...(prev.comments || [])],
      }));
      setNewComment("");
    } catch (err) {
      setActionError(getFriendlyErrorMessage(err, "ثبت نظر انجام نشد. برای ثبت نظر باید وارد حساب کاربری باشید."));
      console.error(err);
    }
  };

  const handleReply = async (commentId) => {
    const text = replyText[commentId];
    if (!text || !text.trim()) return;
    try {
      setActionError("");
      const data = await apiRequest("/comment/", {
        method: "POST",
        body: {
          location_id: id,
          text,
          parent_id: commentId,
        },
      });
      setLocation((prev) => ({
        ...prev,
        comments: prev.comments.map((c) =>
          c.id === commentId
            ? { ...c, replies: [...(c.replies || []), data] }
            : c
        ),
      }));
      setReplyText((prev) => ({ ...prev, [commentId]: "" }));
    } catch (err) {
      setActionError(getFriendlyErrorMessage(err, "ثبت پاسخ انجام نشد. برای پاسخ‌دادن باید وارد حساب کاربری باشید."));
      console.error(err);
    }
  };

  const addRateToLocation = async () => {
    try {
      setActionError("");
      await locationService.addRateToLocation(id, rate);
      setRateSubmit(true);
      fetchLocation();
    } catch (error) {
      setActionError(getFriendlyErrorMessage(error, "ثبت امتیاز انجام نشد. لطفاً امتیاز را انتخاب و وضعیت ورود خود را بررسی کنید."));
      console.error(error);
    }
  };

  if (loading) return <div className="loading-container"><p>در حال بارگذاری...</p></div>;
  if (error) return <div className="error-container"><p className="error-message">خطا: {error}</p></div>;
  if (!location) return <div className="not-found-container"><p>لوکیشن یافت نشد</p></div>;

  return (
    <>
      {currentUserType === "serviceprovider" ? <Header1 /> : <Header />}
      
      <div className="location-page">
        {/* Header Section */}
       <header className="location-page-header">
          <div className="location-header-content">
            <h1 className="location-title">{location.name}</h1>
            <div className="location-header-badges">
              <div className="status-badge">
                <span className={`status-indicator ${location.status}`}></span>
                <span className="status-text">{location.status}</span>
              </div>
            </div>
          </div>
          <p className="location-address">
            <span className="address-icon"></span>
            {location.address}
          </p>
        </header>
        {actionError && (
          <div className="global-error-message" role="alert">
            {actionError}
          </div>
        )}

        {/* Main Content Grid */}
        <div className="location-content">
          {/* Left Column - Basic Information */}
          <section className="info-section basic-info">
            <div className="current-location-info">
              {currentLocation ? (
                <p>
                  <strong>موقعیت فعلی شما:</strong> 
                  {currentLocation.latitude.toFixed(6)}, {currentLocation.longitude.toFixed(6)}
                </p>
              ) : locationError ? (
                <p className="location-error">{locationError}</p>
              ) : (
                <p className="location-loading">در حال دریافت موقعیت...</p>
              )}
            </div>

            <h2 className="section-title">اطلاعات اصلی</h2>
            <div className="info-grid">
              <div className="info-item">
                <span className="info-label">شماره تماس</span>
                <span className="info-value">{location.phone_number}</span>
              </div>
              <div className="info-item">
                <span className="info-label">ساعات خدمات</span>
                <span className="info-value">{location.service_hours}</span>
              </div>
              {location.capacity && (
                <div className="info-item">
                  <span className="info-label">ظرفیت</span>
                  <span className="info-value">{location.capacity}</span>
                </div>
              )}
              {location.average_cost && (
                <div className="info-item">
                  <span className="info-label">میانگین هزینه</span>
                  <span className="info-value">{location.average_cost}</span>
                </div>
              )}
              {location.satisfaction_rate && (
                <div className="info-item">
                  <span className="info-label">رضایت</span>
                  <span className="info-value rating-value">
                    {location.satisfaction_rate}%
                  </span>
                </div>
              )}
              {location.distance && (
                <div className="info-item">
                  <span className="info-label">فاصله</span>
                  <span className="info-value">{location.distance} کیلومتر</span>
                </div>
              )}
              {location.coordinates && location.embedUrl && (
                <div className="map-info-item">
                  <span className="info-label">موقعیت روی نقشه</span>
                  <div className="map-container">
                    <iframe
                      src={location.embedUrl}
                      className="map-frame"
                      title="موقعیت مکانی"
                      loading="lazy"
                      allowFullScreen
                    ></iframe>
                    <div className="map-buttons">
                      {location.latitude && location.longitude && (
                        <a
                          href={`https://nshn.ir/?lat=${location.latitude}&lng=${location.longitude}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="navigation-button"
                        >
                          مشاهده در نقشه نشان
                        </a>
                      )}
                      {location.navigation_link && (
                        <a
                          href={location.navigation_link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="navigation-button"
                        >
                          مسیریابی
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Right Column - Links & Rating */}
          <section className="info-section links-rating">
            <div className="links-container">
              <h3 className="subsection-title">لینک‌های مرتبط</h3>
              <div className="link-buttons">
                {location.booking_link && (
                  <a
                    href={location.booking_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-button booking-link"
                  >
                    <i className="booking-icon"></i>
                    رزرو آنلاین
                  </a>
                )}
                {location.navigation_link && (
                  <a
                    href={location.navigation_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-button navigation-link"
                  >
                    <i className="navigation-icon"></i>
                    مسیریابی
                  </a>
                )}
              </div>
            </div>

            {/* Rating Section */}
            <div className="rating-container">
              <h3 className="subsection-title">امتیاز شما</h3>
              {currentUserType === "serviceuser" ? (rateSubmit ? (
                <div className="rating-input-section">
                  <div className="rate-input-group">
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={rate || ""}
                      onChange={(e) => setRate(e.target.value)}
                      placeholder="0-100"
                      className="rate-input"
                    />
                    <button 
                      onClick={addRateToLocation}
                      className="submit-rate-btn"
                    >
                      ثبت امتیاز
                    </button>
                  </div>
                  <p className="rate-hint">لطفا امتیاز بین 0 تا 100 وارد کنید</p>
                </div>
              ) : (
                <div className="user-rating-display">
                  <span className="rate-label">امتیاز شما:</span>
                  <span className="user-rate-value">{rate}</span>
                  <span className="rate-max">از 100</span>
                </div>
              )) : !isAuthenticated ? (
                <div className="guest-action-prompt">
                  <p>برای ثبت امتیاز و نظر، وارد حساب کاربری شوید.</p>
                  <button
                    type="button"
                    onClick={() => navigate(`/login?next=${encodeURIComponent(`/locations/${id}`)}`, {
                      state: { authMessage: "برای ثبت امتیاز و نظر ابتدا وارد حساب کاربری خود شوید." },
                    })}
                  >
                    ورود به حساب
                  </button>
                </div>
              ) : (
                <p className="rating-not-available">
                  امتیازدهی فقط برای کاربران عادی امکان‌پذیر است.
                </p>
              )}
            </div>
          </section>

          {/* Description Section */}
          {location.description && (
            <section className="description-section">
              <h2 className="section-title">توضیحات</h2>
              <div className="description-content">
                <p>{location.description}</p>
              </div>
            </section>
          )}

          {/* Features Section */}
          {location.features && location.features.length > 0 && (
            <section className="features-section">
              <h2 className="section-title">ویژگی‌ها</h2>
              <div className="features-grid">
                {location.features.map((feature, index) => (
                  <div key={index} className="feature-item">
                    <span className="feature-bullet"></span>
                    <span className="feature-text">{feature}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Media Gallery */}
          {location.media && location.media.length > 0 && (
            <section className="media-section">
              <h2 className="section-title">گالری تصاویر و ویدیو</h2>
              <div className="media-gallery">
                {location.media.map((m) => (
                  <div key={m.id} className={`media-item ${m.type}`}>
                    <div className="media-wrapper">
                      {m.type === "image" ? (
                        <img
                          src={m.file}
                          alt={location.name}
                          className="media-content"
                          loading="lazy"
                        />
                      ) : (
                        <video controls className="media-content">
                          <source src={m.file} type="video/mp4" />
                        </video>
                      )}
                      <div className="media-stats">
                        <span className="stat likes">
                          <i className="like-icon"></i>
                          {m.likes}
                        </span>
                        <span className="stat views">
                          <i className="view-icon"></i>
                          {m.views}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
          

          {/* Comments Section */}
          <section className="comments-section">
            <div className="comments-header">
              <h2 className="section-title">
                نظرات ({location.comments?.length || 0})
              </h2>
              <span className="review-count">
                تعداد کل نظرات: {location.review_count}
              </span>
            </div>

            {/* Add Comment Form */}
            {currentUserType === "serviceuser" && (
              <div className="add-comment-form">
                <h3 className="form-title">افزودن نظر جدید</h3>
                <div className="comment-input-group">
                  <textarea
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="نظر خود را در مورد این مکان بنویسید..."
                    className="comment-textarea"
                    rows="4"
                  />
                  <button 
                    onClick={handleAddComment}
                    className="submit-comment-btn"
                    disabled={!newComment.trim()}
                  >
                    ارسال نظر
                  </button>
                </div>
              </div>
            )}
            {!isAuthenticated && (
              <div className="guest-action-prompt comment-login-prompt">
                <p>برای ثبت نظر درباره‌ی این مکان، ابتدا وارد حساب کاربری شوید.</p>
                <button
                  type="button"
                  onClick={() => navigate(`/login?next=${encodeURIComponent(`/locations/${id}`)}`, {
                    state: { authMessage: "برای ثبت نظر ابتدا وارد حساب کاربری خود شوید." },
                  })}
                >
                  ورود برای ثبت نظر
                </button>
              </div>
            )}

            {/* Comments List */}
            <div className="comments-list">
              {location.comments && location.comments.length > 0 ? (
                <ul className="comments-container">
                  {location.comments.map((comment) => (
                    <li key={comment.id} className="comment-item">
                      <div className="comment-header">
                        <span className="comment-user">{comment.user}</span>
                        <span className="comment-date">
                          {new Date(comment.created_at).toLocaleString('fa-IR')}
                        </span>
                      </div>
                      <p className="comment-text">{comment.text}</p>

                      {/* Replies */}
                      {comment.replies && comment.replies.length > 0 && (
                        <div className="replies-container">
                          {comment.replies.map((reply) => (
                            <div key={reply.id} className="reply-item">
                              <div className="reply-header">
                                <span className="reply-user">
                                  <i className="reply-icon"></i>
                                  {reply.user}
                                </span>
                                <span className="reply-date">
                                  {new Date(reply.created_at).toLocaleString('fa-IR')}
                                </span>
                              </div>
                              <p className="reply-text">{reply.text}</p>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Reply Form for Provider */}
                      {currentUserType === "serviceprovider" && (
                        <div className="reply-form">
                          <div className="reply-input-group">
                            <textarea
                              value={replyText[comment.id] || ""}
                              onChange={(e) =>
                                setReplyText((prev) => ({
                                  ...prev,
                                  [comment.id]: e.target.value,
                                }))
                              }
                              placeholder="پاسخ خود را بنویسید..."
                              className="reply-textarea"
                              rows="2"
                            />
                            <button
                              onClick={() => handleReply(comment.id)}
                              className="submit-reply-btn"
                              disabled={!replyText[comment.id]?.trim()}
                            >
                              ارسال پاسخ
                            </button>
                          </div>
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="no-comments">
                  <p>هنوز نظری ثبت نشده است.</p>
                </div>
              )}
            </div>
          </section>

          {/* Meta Information */}
          <footer className="location-footer">
            <div className="meta-info">
              <span className="meta-item">
                <i className="calendar-icon"></i>
                ایجاد: {new Date(location.created_at).toLocaleString('fa-IR')}
              </span>
              <span className="meta-item">
                <i className="update-icon"></i>
                بروزرسانی: {new Date(location.updated_at).toLocaleString('fa-IR')}
              </span>
            </div>
          </footer>
        </div>
      </div>
    </>
  );
};

export default LocationPage;
