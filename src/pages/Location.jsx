import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import locationService from "../services/locationService";
import authService from "../services/authService";
import apiRequest, { getFriendlyErrorMessage } from "../services/apiClient";
import "../styles/location.css";
import Header from "../components/Layout/Header";
import Header1 from "../components/Layout/Header1";

const STATUS_LABELS = {
  open: "باز",
  closed: "بسته",
  busy: "شلوغ",
  maintenance: "موقتاً تعطیل",
};

const RATING_LABELS = ["ضعیف", "معمولی", "خوب", "خیلی خوب", "عالی"];

const formatPersianNumber = (value, options) =>
  Number(value).toLocaleString("fa-IR", options);

const LocationPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [location, setLocation] = useState(null);
  const [currentLocation, setCurrentLocation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [actionError, setActionError] = useState("");
  const [newComment, setNewComment] = useState("");
  const [replyText, setReplyText] = useState({});
  const [rate, setRate] = useState(null);
  const [savedRate, setSavedRate] = useState(null);
  const [ratingHover, setRatingHover] = useState(0);
  const [ratingSubmitting, setRatingSubmitting] = useState(false);
  const [ratingMessage, setRatingMessage] = useState("");
  const isAuthenticated = authService.isAuthenticated();
  const currentUserType = isAuthenticated ? localStorage.getItem("user_type") : null;

  const fetchLocation = async () => {
    try {
      if (currentUserType === "serviceuser") {
        try {
          const rateData = await locationService.getRateOfLocationByUser(id);
          const userRate = Number(rateData?.rate);
          const normalizedRate =
            Number.isInteger(userRate) && userRate >= 1 && userRate <= 5
              ? userRate
              : null;
          setRate(normalizedRate);
          setSavedRate(normalizedRate);
        } catch (rateError) {
          console.error("دریافت امتیاز کاربر انجام نشد", rateError);
        }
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
      }
    );
  } else {
    console.info("مرورگر از مکان‌یابی پشتیبانی نمی‌کند.");
  }


    } catch (err) {
      console.error("دریافت موقعیت مکانی انجام نشد", err);
    } finally {
      // بارگذاری صفحه به دریافت موقعیت مرورگر وابسته نیست.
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
    const normalizedRate = Number(rate);

    if (!Number.isInteger(normalizedRate) || normalizedRate < 1 || normalizedRate > 5) {
      setActionError("لطفاً یکی از امتیازهای ۱ تا ۵ را انتخاب کنید.");
      return;
    }

    try {
      setActionError("");
      setRatingMessage("");
      setRatingSubmitting(true);
      const response = await locationService.addRateToLocation(id, normalizedRate);
      const submittedRate = Number(response?.rate ?? normalizedRate);

      setRate(submittedRate);
      setSavedRate(submittedRate);
      setRatingMessage("امتیاز شما با موفقیت ثبت شد.");

      if (response?.satisfaction_rate !== undefined) {
        setLocation((previousLocation) => ({
          ...previousLocation,
          satisfaction_rate: response.satisfaction_rate,
          satisfaction_rate_count:
            response.satisfaction_rate_count ??
            previousLocation.satisfaction_rate_count,
        }));
      }
    } catch (error) {
      setActionError(getFriendlyErrorMessage(error, "ثبت امتیاز انجام نشد. لطفاً امتیاز را انتخاب و وضعیت ورود خود را بررسی کنید."));
      console.error(error);
    } finally {
      setRatingSubmitting(false);
    }
  };

  if (loading) return <div className="loading-container"><p>در حال بارگذاری...</p></div>;
  if (error) return <div className="error-container"><p className="error-message">خطا: {error}</p></div>;
  if (!location) return <div className="not-found-container"><p>لوکیشن یافت نشد</p></div>;

  return (
    <>
      {currentUserType === "serviceprovider" ? <Header1 /> : <Header />}
      
      <div className="location-page">
        <header className="location-page-header">
          <div className="location-header-content">
            <div className="location-heading-copy">
              <span className="location-eyebrow">معرفی مکان</span>
              <h1 className="location-title">{location.name}</h1>
              <p className="location-address">
                <span className="address-icon" aria-hidden="true"></span>
                {location.address}
              </p>
            </div>
            <div className="location-header-badges">
              <div className="status-badge">
                <span className={`status-indicator ${location.status}`}></span>
                <span className="status-text">
                  {STATUS_LABELS[location.status] || location.status || "نامشخص"}
                </span>
              </div>
              {location.satisfaction_rate !== undefined &&
                location.satisfaction_rate !== null && (
                  <div
                    className="location-score"
                    aria-label={`امتیاز ${formatPersianNumber(location.satisfaction_rate, {
                      maximumFractionDigits: 1,
                    })} از ۵`}
                  >
                    <span className="location-score-star" aria-hidden="true">★</span>
                    <strong>
                      {formatPersianNumber(location.satisfaction_rate, {
                        minimumFractionDigits: 1,
                        maximumFractionDigits: 1,
                      })}
                    </strong>
                    <span>از ۵</span>
                  </div>
                )}
            </div>
          </div>

          {(location.booking_link || location.navigation_link) && (
            <div className="location-quick-actions">
              {location.navigation_link && (
                <a
                  href={location.navigation_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="location-quick-action primary"
                >
                  <span aria-hidden="true">⌖</span>
                  مسیریابی
                </a>
              )}
              {location.booking_link && (
                <a
                  href={location.booking_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="location-quick-action"
                >
                  <span aria-hidden="true">◷</span>
                  رزرو آنلاین
                </a>
              )}
            </div>
          )}
        </header>
        {actionError && (
          <div className="global-error-message" role="alert">
            {actionError}
          </div>
        )}

        {/* Main Content Grid */}
        <div className="location-content">
          <section className="info-section basic-info">
            <div className="section-heading-row">
              <div>
                <span className="section-kicker">در یک نگاه</span>
                <h2 className="section-title">اطلاعات اصلی</h2>
              </div>
              {location.distance !== undefined && location.distance !== null && (
                <span className="distance-chip">{location.distance} کیلومتر فاصله</span>
              )}
            </div>
            <div className="info-grid">
              <div className="info-item">
                <span className="info-label">شماره تماس</span>
                <span className="info-value" dir="ltr">
                  {location.phone_number || "ثبت نشده"}
                </span>
              </div>
              <div className="info-item">
                <span className="info-label">ساعات خدمات</span>
                <span className="info-value">{location.service_hours || "ثبت نشده"}</span>
              </div>
              {location.capacity !== undefined && location.capacity !== null && (
                <div className="info-item">
                  <span className="info-label">ظرفیت</span>
                  <span className="info-value">{location.capacity} نفر</span>
                </div>
              )}
              {location.average_cost !== undefined && location.average_cost !== null && (
                <div className="info-item">
                  <span className="info-label">میانگین هزینه</span>
                  <span className="info-value">{location.average_cost}</span>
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

          <section className="info-section links-rating">
            <div className="rating-container">
              <div className="rating-heading">
                <span className="rating-heading-icon" aria-hidden="true">★</span>
                <div>
                  <span className="section-kicker">تجربه شما</span>
                  <h3 className="subsection-title">به این مکان امتیاز بده</h3>
                </div>
              </div>

              {currentUserType === "serviceuser" ? (
                <div className="rating-input-section">
                  <div
                    className="star-rating"
                    role="radiogroup"
                    aria-label="انتخاب امتیاز از ۱ تا ۵"
                    onMouseLeave={() => setRatingHover(0)}
                  >
                    {[1, 2, 3, 4, 5].map((star) => {
                      const activeRate = ratingHover || rate || 0;

                      return (
                        <button
                          key={star}
                          type="button"
                          role="radio"
                          aria-checked={rate === star}
                          aria-label={`${star} ستاره`}
                          className={`rating-star ${star <= activeRate ? "active" : ""}`}
                          onMouseEnter={() => setRatingHover(star)}
                          onFocus={() => setRatingHover(star)}
                          onBlur={() => setRatingHover(0)}
                          onClick={() => {
                            setRate(star);
                            setRatingMessage("");
                            setActionError("");
                          }}
                        >
                          ★
                        </button>
                      );
                    })}
                  </div>

                  <div className="rating-selection-copy" aria-live="polite">
                    {rate ? (
                      <>
                        <strong>{RATING_LABELS[rate - 1]}</strong>
                        <span className="rating-divider" aria-hidden="true">•</span>
                        <span className="rating-value">
                          امتیاز {formatPersianNumber(rate)} از ۵
                        </span>
                      </>
                    ) : (
                      <span>برای ثبت تجربه‌تان یک ستاره انتخاب کنید.</span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={addRateToLocation}
                    className="submit-rate-btn"
                    disabled={
                      ratingSubmitting ||
                      !rate ||
                      Number(rate) === Number(savedRate)
                    }
                  >
                    {ratingSubmitting ? (
                      <>
                        <span className="button-spinner" aria-hidden="true"></span>
                        در حال ثبت
                      </>
                    ) : savedRate ? (
                      "ثبت امتیاز جدید"
                    ) : (
                      "ثبت امتیاز"
                    )}
                  </button>

                  {savedRate && !ratingMessage && (
                    <p className="saved-rating-note">
                      امتیاز فعلی شما {formatPersianNumber(savedRate)} از ۵ است؛ برای تغییر، ستاره دیگری انتخاب کنید.
                    </p>
                  )}
                  {ratingMessage && (
                    <p className="rating-success-message" role="status">
                      <span aria-hidden="true">✓</span>
                      {ratingMessage}
                    </p>
                  )}
                </div>
              ) : !isAuthenticated ? (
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
