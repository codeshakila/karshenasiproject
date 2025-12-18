import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/landing.css";

/* ================== Data ================== */
const categories = [
  {
    name: "پارک‌ها",
    count: "25+",
    color: "#DC2626",
    icon: "M12 2C8 2 4 6 4 12C4 18 12 24 12 24C12 24 20 18 20 12C20 6 16 2 12 2Z",
  },
  {
    name: "رستوران‌ها",
    count: "50+",
    color: "#EF4444",
    icon: "M3 3H21V21H3V3Z",
  },
  {
    name: "کافه‌ها",
    count: "30+",
    color: "#F87171",
    icon: "M12 2L2 7L12 12L22 7L12 2Z",
  },
  {
    name: "موزه‌ها",
    count: "15+",
    color: "#DC2626",
    icon: "M4 4H20V20H4V4Z",
  },
  {
    name: "مراکز خرید",
    count: "20+",
    color: "#EF4444",
    icon: "M3 3L5 17H19L21 3H3Z",
  },
  {
    name: "طبیعت‌گردی",
    count: "18+",
    color: "#F87171",
    icon: "M12 2L2 12L12 22L22 12L12 2Z",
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
              <h1 className="hero-title">
                <span className="title-line">راهنمای کامل</span>
                <span className="gradient-text">مکان‌های تفریحی مشهد</span>
              </h1>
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
                  <div className="stat-number">150+</div>
                  <div className="stat-label">مکان</div>
                </div>
                <div className="stat">
                  <div className="stat-number">500+</div>
                  <div className="stat-label">کاربر</div>
                </div>
                <div className="stat">
                  <div className="stat-number">1000+</div>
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
                <span className="category-count" style={{ color: cat.color }}>
                  {cat.count}
                </span>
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

      {/* Footer */}
      <footer className="footer">
        <div className="footer-glow"></div>

        <div className="container footer-container">
          <div className="footer-brand">
            <h3 className="footer-logo">کجا برم؟</h3>
            <p className="footer-desc">
              مرجع هوشمند کشف بهترین مکان‌های تفریحی، گردشگری و غذایی در شهر
              مشهد
            </p>
          </div>

          <div className="footer-links">
            <h4>دسترسی سریع</h4>
            <ul>
              <li>
                <a href="#">خانه</a>
              </li>
              <li>
                <a href="#">دسته‌بندی‌ها</a>
              </li>
              <li>
                <a href="#">درباره ما</a>
              </li>
              <li>
                <a href="#">تماس با ما</a>
              </li>
            </ul>
          </div>

          <div className="footer-links">
            <h4>حساب کاربری</h4>
            <ul>
              <li>
                <a href="/login">ورود</a>
              </li>
              <li>
                <a href="/signup">ثبت‌نام</a>
              </li>
              <li>
                <a href="#">علاقه‌مندی‌ها</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© ۱۴۰۴ – تمامی حقوق محفوظ است | KojaBeram</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
