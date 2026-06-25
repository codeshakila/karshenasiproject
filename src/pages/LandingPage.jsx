import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../components/Layout/Footer";
import "../styles/landing.css";

/* ================== Data ================== */
const categories = [
  {
    name: "رستوران‌ها",
    count: "45 مکان",
    color: "#ffe11bae",
    icon: "M3 12h18M12 3v18",
  },
  {
    name: "کافه‌ها",
    count: "32 مکان",
    color: "#ffe11bae",
    icon: "M4 8h16v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8z",
  },
  {
    name: "تفریحی",
    count: "28 مکان",
    color: "#ffe11bae",
    icon: "M3 6l9 6 9-6",
  },
  {
    name: "گردشگری",
    count: "21 مکان",
    color: "#ffe11bae",
    icon: "M12 2l4 8H8l4-8z",
  },
];

/* ================== Component ================== */
const LandingPage = () => {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);

  /* Scroll Effect */
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleEnterSite = () => {
    navigate("/home");
  };

  return (
    <div className="landing-page" dir="rtl">
      {/* Animated Background */}
      <div className="animated-bg">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
      </div>

      {/* Navigation */}
      <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="container">
          <div className="navbar-content">
            <div className="logo">
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
              <span>کجا برم؟</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <section class="hero1">
                <h1 className="hero-title">
                  <span className="title-line">با ما دیگه</span>
                  <span className="gradient-text">دغدغه جای تفریح نداری!</span>
                </h1>
              </section>
              <p className="hero-description">
                سامانه‌ای هوشمند برای کشف، ارزیابی و مدیریت بهترین مکان‌های
                تفریحی، رستوران‌ها، کافه‌ها و مراکز گردشگری شهر مشهد.
              </p>
              <div className="hero-buttons">
                <button
                  className="btn-large btn-primary"
                  onClick={handleEnterSite}
                >
                  شروع کنید
                </button>
                <button
                  className="btn-large btn-outline"
                  onClick={() => navigate("/aboutus")}
                >
                  درباره ما
                </button>
              </div>
              <div className="hero-stats">
                <div className="stat">
                  <div className="stat-number">0+</div>
                  <div className="stat-label">مکان</div>
                </div>
                <div className="stat">
                  <div className="stat-number">0+</div>
                  <div className="stat-label">کاربر</div>
                </div>
                <div className="stat">
                  <div className="stat-number">0+</div>
                  <div className="stat-label">نظر</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="categories">
        <div className="container">
          <div className="section-header">
            <h2>دسته‌بندی مکان‌ها</h2>
            <p>انتخاب کنید و کشف کنید</p>
          </div>
          <div className="categories-grid">
            {categories.map((cat, idx) => (
              <div className="category-card" key={idx}>
                <div className="category-icon" style={{ color: cat.color }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d={cat.icon} stroke="currentColor" strokeWidth="2" />
                  </svg>
                </div>
                <h3>{cat.name}</h3>
                <span className="category-count">{cat.count}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Kaja Beram */}
      <section className="features">
        <div className="container">
          <div className="section-header">
            <h2>چرا کجا برم؟</h2>
            <p>همه چیز برای پیدا کردن بهترین تجربه</p>
          </div>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
              </div>
              <h3>اطلاعات دقیق مکان</h3>
              <p>جزئیات کامل و به‌روز از هر مکان تفریحی و گردشگری</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
              </div>
              <h3>نظرات واقعی کاربران</h3>
              <p>تجربه‌های واقعی دیگران رو قبل از بازدید بخون</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
                  <path d="M2 17l10 5 10-5"></path>
                  <path d="M2 12l10 5 10-5"></path>
                </svg>
              </div>
              <h3>پیشنهاد هوشمند</h3>
              <p>بر اساس سلیقه و تاریخچه‌ات، بهترین جاها رو پیشنهاد می‌دیم</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <div className="container">
          <div className="cta-content">
            <h2>آماده شروع هستید؟</h2>
            <p>همین الان عضو شوید و مکان‌های جذاب را کشف کنید</p>
            <button className="btn-large btn-primary" onClick={handleEnterSite}>
              شروع کنید
            </button>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default LandingPage;
