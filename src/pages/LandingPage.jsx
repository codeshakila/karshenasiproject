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

  const handleLogin = () => {
    navigate("/login?type=serviceuser");
  };

  const handleSignup = () => {
    navigate("/signup?type=serviceuser");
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
            <div className="nav-actions">
              <button className="btn-outline" onClick={handleLogin}>
                ورود
              </button>
              <button className="btn-primary" onClick={handleSignup}>
                ثبت‌نام
              </button>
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
                  onClick={handleSignup}
                >
                  شروع کنید
                </button>
                <button className="btn-large btn-outline">درباره ما</button>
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

      {/* CTA */}
      <section className="cta">
        <div className="container">
          <div className="cta-content">
            <h2>آماده شروع هستید؟</h2>
            <p>همین الان عضو شوید و مکان‌های جذاب را کشف کنید</p>
            <button className="btn-large btn-primary" onClick={handleSignup}>
              ثبت نام رایگان
            </button>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default LandingPage;
