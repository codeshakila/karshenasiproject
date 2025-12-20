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
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const [recentLocations, setRecentLocations] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [loadingHistory, setLoadingHistory] = useState(true);

  // ============================
  // 🔐 بررسی دسترسی کاربر
  // ============================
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

  // ============================
  // 📜 تاریخچه و پیشنهادات
  // ============================
  const fetchUserHistory = async () => {
    try {
      // TODO: دریافت پیشنهادات شخصی‌سازی شده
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

  // ============================
  // 🔍 جستجو
  // ============================
  const handleSearch = (e) => {
    e.preventDefault();
    console.log("جستجو برای:", searchQuery);
  };

  const handleSearchResult = async () => {
    try {
      const data = await locationService.getSearchResult(searchQuery);
      setSuggestions(data);
      setShowSuggestions(true);
    } catch (err) {
      console.error("Search error:", err);
    }
  };

  // ============================
  // ⚙️ اجرای اولیه
  // ============================
  useEffect(() => {
    checkProviderAccess();
    fetchUserHistory();
    fetchVisitedLocations();
  }, [navigate]);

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
                    type="button"
                    className="search-submit-btn"
                    onClick={handleSearchResult}
                  >
                    جستجو
                  </button>
                </div>
              </form>

              {showSuggestions && suggestions.length > 0 && (
                <div className="search-suggestions">
                  <div className="suggestions-header">نتایج جستجو</div>
                  {suggestions.map((location) => (
                    <button
                      key={location.id}
                      className="suggestion-item"
                      onClick={() => setSearchQuery(location.name)}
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
                      <div>
                        <strong>{location.name}</strong>
                        <div className="suggestion-details">
                          {location.address} | رضایت:{" "}
                          {location.satisfaction_rate}%
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* بقیه JSX (history, recommendations, features) بدون تغییر باقی می‌ماند */}
      </main>

      <Footer />
    </div>
  );
};

export default Home;
