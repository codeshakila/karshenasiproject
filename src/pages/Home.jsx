import React, { useState, useEffect } from "react";
import Header from "../components/Layout/Header";
import Footer from "../components/Layout/Footer";
import { useNavigate } from "react-router-dom";
import "../styles/home.css";
import locationService from "../services/locationService";
import authService from "../services/authService";
import { getFriendlyErrorMessage } from "../services/apiClient";
import RestaurantOutlinedIcon from "@mui/icons-material/RestaurantOutlined";
import LocalCafeOutlinedIcon from "@mui/icons-material/LocalCafeOutlined";
import AttractionsOutlinedIcon from "@mui/icons-material/AttractionsOutlined";
import TravelExploreOutlinedIcon from "@mui/icons-material/TravelExploreOutlined";

const homeValueProps = [
  {
    icon: "⌖",
    title: "اطلاعات کامل مکان‌ها",
    description: "آدرس، وضعیت، امتیاز و جزئیات هر مکان را یک‌جا ببین.",
  },
  {
    icon: "★",
    title: "انتخاب با خیال راحت",
    description: "امتیازها و نظرهای واقعی به تو کمک می‌کنند بهتر انتخاب کنی.",
  },
  {
    icon: "✦",
    title: "پیشنهاد متناسب با تو",
    description: "با جستجو و کشف مکان‌های تازه، سریع‌تر به انتخاب مناسب برس.",
  },
  {
    icon: "◷",
    title: "به‌روز و کاربردی",
    description: "وضعیت مکان‌ها و اطلاعات مهم را قبل از رفتن بررسی کن.",
  },
];

const homeCategories = [
  { name: "رستوران‌ها", search: "رستوران", icon: RestaurantOutlinedIcon },
  { name: "کافه‌ها", search: "کافه", icon: LocalCafeOutlinedIcon },
  { name: "تفریحی", search: "تفریحی", icon: AttractionsOutlinedIcon },
  { name: "گردشگری", search: "گردشگری", icon: TravelExploreOutlinedIcon },
];

const homeServiceItems = [
  "جست‌وجوی سریع بر اساس نام و آدرس",
  "مقایسه‌ی مکان‌ها با امتیاز و نظر کاربران",
  "مشاهده‌ی وضعیت و جزئیات پیش از مراجعه",
  "دسترسی به رویدادها و پیشنهادهای ویژه",
];

const getHomeLocationImage = (location) => {
  if (location.image || location.image_url)
    return location.image || location.image_url;
  const imageMedia = (location.media || []).find(
    (item) => item.type === "image",
  );
  return imageMedia?.thumbnail || imageMedia?.url || null;
};

const formatHomeNumber = (value) =>
  new Intl.NumberFormat("fa-IR").format(Number(value) || 0);

const Home = () => {
  const navigate = useNavigate();
  const isAuthenticated = authService.isAuthenticated();
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResponse, setSearchResponse] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [recentLocations, setRecentLocations] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [loadingHistory, setLoadingHistory] = useState(true);
  const [suggestions, setSuggestions] = useState([]);
  const [error, setError] = useState(null);
  const [historyError, setHistoryError] = useState("");
  const [events, setEvents] = useState([]);

  const [homeLocations, setHomeLocations] = useState([]);
  const [loadingLocations, setLoadingLocations] = useState(true);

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
          "دریافت رویدادهای مکان‌های بازدیدشده انجام نشد. اتصال به سرور را بررسی کنید.",
        ),
      );
      console.error("خطا در دریافت لوکیشن‌های بازدید شده", err);
    } finally {
      setLoadingHistory(false);
    }
  };

  const fetchHomeLocations = async () => {
    setLoadingLocations(true);
    try {
      const data = await locationService.getAllLocation();
      setHomeLocations(data);
    } catch (err) {
      console.error("خطا در دریافت مکان‌های صفحه اصلی:", err);
      setHomeLocations([]);
    } finally {
      setLoadingLocations(false);
    }
  };

  useEffect(() => {
    fetchUserHistory();
    if (isAuthenticated) {
      fetchEventofVisitedLocations();
    } else {
      setLoadingHistory(false);
    }
    fetchHomeLocations();
  }, [navigate, isAuthenticated]);

  const goToLoginForPersonalizedFeature = (message) => {
    navigate(`/login?next=${encodeURIComponent("/home")}`, {
      state: { authMessage: message },
    });
  };

  // Handle search submit
  const handleSearch = async (e) => {
    e.preventDefault();

    const userPrompt = searchQuery.trim();
    if (!userPrompt) {
      setError("برای جستجو، حال‌وهوای جای موردنظرت را بنویس.");
      setSearchResponse(null);
      return;
    }

    setLoading(true);
    setError(null);
    setSearchResponse(null);
    try {
      const response = await locationService.getSearchResult(userPrompt);
      setSearchResponse(response);
      // شناسه‌های place_* متعلق به موتور پیشنهاد هستند و مسیر مستقیم مکان نیستند؛
      // بنابراین فعلاً متن نهایی هوش مصنوعی را نمایش می‌دهیم، نه لینک‌های نامعتبر.
      setSuggestions([]);
      setShowSuggestions(true);
    } catch (err) {
      setError(
        getFriendlyErrorMessage(
          err,
          "جستجو انجام نشد. عبارت جستجو و اتصال به سرور را بررسی کنید.",
        ),
      );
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
            <span className="home-hero-overline">
              کجا برم؟ راهنمای انتخاب جای بعدی تو
            </span>
            <h1 className="hero-question">دیگر دغدغه‌ی جای تفریح نداری!</h1>
            <p className="home-hero-description">
              بهترین مکان‌های تفریحی، رستوران‌ها، کافه‌ها و تجربه‌های تازه را
              پیدا کن و قبل از رفتن با خیال راحت انتخاب کن.
            </p>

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
                    placeholder="چی تو حالته؟!"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      if (searchResponse) setSearchResponse(null);
                    }}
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

              {!loading && searchResponse?.final_recommendation && (
                <article className="ai-recommendation-card" aria-live="polite">
                  <div className="ai-recommendation-header">
                    <span className="ai-recommendation-icon" aria-hidden="true">
                      ✦
                    </span>
                    <div>
                      <span>پیشنهاد هوشمند برای تو</span>
                      <strong>بر اساس چیزی که گفتی</strong>
                    </div>
                  </div>
                  <p>{searchResponse.final_recommendation}</p>
                </article>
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

            <div className="home-hero-stats">
              <div>
                <strong>{formatHomeNumber(homeLocations.length)}</strong>
                <span>مکان در سامانه</span>
              </div>
              <div>
                <strong>{formatHomeNumber(events.length)}</strong>
                <span>رویداد قابل مشاهده</span>
              </div>
              <div>
                <strong>
                  {formatHomeNumber(
                    homeLocations.reduce(
                      (sum, location) => sum + (location.review_count || 0),
                      0,
                    ),
                  )}
                </strong>
                <span>نظر ثبت‌شده</span>
              </div>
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
                    <div className="guest-feature-icon" aria-hidden="true">
                      🔐
                    </div>
                    <p>تاریخچه‌ی سفرهایت را اینجا ببین</p>
                    <span>
                      برای ثبت مکان‌های بازدیدشده، ابتدا وارد حساب کاربری شو.
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        goToLoginForPersonalizedFeature(
                          "برای ثبت مکان‌های بازدیدشده ابتدا وارد حساب کاربری خود شوید.",
                        )
                      }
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
                    <div className="guest-feature-icon" aria-hidden="true">
                      ✨
                    </div>
                    <p>پیشنهادهای مخصوص تو</p>
                    <span>
                      بعد از ورود، پیشنهادها بر اساس سلیقه و سابقه‌ی سفرت
                      شخصی‌سازی می‌شوند.
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        goToLoginForPersonalizedFeature(
                          "برای دیدن پیشنهادهای شخصی‌سازی‌شده ابتدا وارد حساب کاربری خود شوید.",
                        )
                      }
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

        <section className="home-value-section" id="home-features">
          <div className="home-section-container">
            <div className="home-section-heading">
              <span>چرا کجا برم؟</span>
              <h2>انتخاب بهتر، قبل از بیرون رفتن</h2>
              <p>
                همه‌چیز را ساده کرده‌ایم تا پیدا کردن جای مناسب، خودش یک تجربه‌ی
                خوب باشد.
              </p>
            </div>
            <div className="home-value-grid">
              {homeValueProps.map((item) => (
                <article className="home-value-card" key={item.title}>
                  <div className="home-value-icon" aria-hidden="true">
                    {item.icon}
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="home-featured-section" id="home-discover">
          <div className="home-section-container">
            <div className="home-section-heading home-section-heading-row">
              <div>
                <span>از همین‌جا شروع کن</span>
                <h2>مکان‌های پیشنهادی برای کشف</h2>
                <p>چند انتخاب واقعی از مکان‌های ثبت‌شده در سامانه.</p>
              </div>
            </div>

            {loadingLocations ? (
              <div className="home-inline-loading">
                <div className="loading-spinner"></div>
                <span>در حال دریافت مکان‌ها...</span>
              </div>
            ) : homeLocations.length > 0 ? (
              <div className="home-featured-grid">
                {homeLocations.slice(0, 6).map((location) => {
                  const image = getHomeLocationImage(location);
                  return (
                    <article
                      className="home-featured-card"
                      key={location.id}
                      onClick={() => navigate(`/locations/${location.id}`)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          navigate(`/locations/${location.id}`);
                        }
                      }}
                      role="button"
                      tabIndex={0}
                    >
                      <div className="home-featured-image">
                        {image ? (
                          <img src={image} alt={location.name} loading="lazy" />
                        ) : (
                          <div
                            className="home-featured-placeholder"
                            aria-hidden="true"
                          >
                            ⌖
                          </div>
                        )}
                        {location.status && (
                          <span
                            className={`home-featured-status home-status-${location.status}`}
                          >
                            {location.status === "open"
                              ? "باز"
                              : location.status === "closed"
                                ? "بسته"
                                : location.status}
                          </span>
                        )}
                      </div>
                      <div className="home-featured-content">
                        <h3>{location.name}</h3>
                        <p className="home-featured-address">
                          ⌖ {location.address}
                        </p>
                        <div className="home-featured-meta">
                          <span>★ {location.satisfaction_rate ?? 0}</span>
                          <span>◌ {location.review_count ?? 0} نظر</span>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="home-empty-panel">
                هنوز مکانی برای نمایش ثبت نشده است.
              </div>
            )}
          </div>
        </section>

        <section className="home-category-section">
          <div className="home-section-container">
            <div className="home-section-heading">
              <span>سریع‌تر پیدا کن</span>
              <h2>دسته‌بندی‌های محبوب</h2>
              <p>مسیر کشف را با حال‌وهوای امروزت شروع کن.</p>
            </div>
            <div className="home-category-grid">
              {homeCategories.map((category) => {
                const CategoryIcon = category.icon;

                return (
                  <button
                    type="button"
                    className="home-category-card"
                    key={category.name}
                    onClick={() =>
                      navigate(
                        `/locations?search=${encodeURIComponent(category.search)}`,
                      )
                    }
                  >
                    <span className="home-category-icon" aria-hidden="true">
                      <CategoryIcon />
                    </span>
                    <span className="home-category-name">{category.name}</span>
                    <span className="home-category-link">مشاهده مکان‌ها</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section className="home-service-section">
          <div className="home-section-container home-service-grid">
            <div className="home-service-copy">
              <span className="home-section-kicker">چطور کار می‌کنیم؟</span>
              <h2>همه‌ی مسیر انتخاب، در یک تجربه‌ی ساده</h2>
              <p>
                از جست‌وجوی سریع تا بررسی امتیاز و جزئیات؛ کجا برم کمک می‌کند
                قبل از تصمیم، تصویر واضحی از مقصدت داشته باشی.
              </p>
              <ul>
                {homeServiceItems.map((item) => (
                  <li key={item}>
                    <span aria-hidden="true">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="home-service-visual" aria-hidden="true">
              <div className="home-service-orbit orbit-one"></div>
              <div className="home-service-orbit orbit-two"></div>
              <div className="home-service-card service-card-back"></div>
              <div className="home-service-card service-card-front">
                <span className="home-service-card-icon">⌖</span>
                <strong>انتخاب هوشمند</strong>
                <span>امتیازها، نظرها و جزئیات واقعی</span>
                <div className="home-service-card-line"></div>
                <div className="home-service-card-line short"></div>
              </div>
            </div>
          </div>
        </section>

        <section className="home-cta-section">
          <div className="home-section-container">
            <div>
              <span>وقتشه جای بعدی رو پیدا کنی</span>
              <h2>حالا دوست داری کجا بری؟</h2>
              <p>جستجو کن، مقایسه کن و تجربه‌ی بعدی‌ات را با خیال راحت بساز.</p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Home;
