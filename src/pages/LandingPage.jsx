import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../components/Layout/Footer";
import "../styles/landing.css";

/* ================== Data ================== */
const categories = [
  {
    name: "رستوران‌ها",
    count: "45 مکان",
    icon: "M3 12h18M12 3v18",
  },
  {
    name: "کافه‌ها",
    count: "32 مکان",
    icon: "M4 8h16v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8z",
  },
  {
    name: "تفریحی",
    count: "28 مکان",
    icon: "M3 6l9 6 9-6",
  },
  {
    name: "گردشگری",
    count: "21 مکان",
    icon: "M12 2l4 8H8l4-8z",
  },
];

const valueProps = [
  {
    title: "اطلاعات دقیق مکان",
    desc: "جزئیات کامل و به‌روز از هر مکان تفریحی، رستوران و مرکز گردشگری",
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
  {
    title: "نظرات واقعی کاربران",
    desc: "پیش از هر بازدید، تجربه‌ی واقعی دیگران رو بخون و مطمئن انتخاب کن",
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
  },
  {
    title: "پیشنهاد هوشمند",
    desc: "بر اساس سلیقه و تاریخچه‌ی جست‌وجوت، بهترین جاها رو بهت پیشنهاد می‌دیم",
    icon: (
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
  },
];

const serviceItems = [
  "جست‌وجوی سریع بر اساس موقعیت و دسته‌بندی",
  "مقایسه‌ی مکان‌ها با امتیاز و نظرات واقعی",
  "پیشنهادهای شخصی‌سازی‌شده برای هر کاربر",
  "به‌روزرسانی مداوم اطلاعات و ساعات کاری",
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
      {/* Navigation */}
      <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="container">
          <div className="navbar-content">
            <div className="logo">
              <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
              <span>کجا برم؟</span>
            </div>
            <div className="nav-actions">
              <button className="btn-outline" onClick={() => navigate("/aboutus")}>
                درباره ما
              </button>
              <button className="btn-primary" onClick={handleEnterSite}>
                شروع کنید
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero">
        <div className="animated-bg">
          <div className="gradient-orb orb-1"></div>
          <div className="gradient-orb orb-2"></div>
        </div>
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <div className="hero1">
                <span className="hero-overline">با ما دیگه</span>
                <h1 className="hero-title">
                  <span className="title-line">دغدغه‌ی جای تفریح</span>
                  <span className="gradient-text">نداری!</span>
                </h1>
              </div>
              <p className="hero-description">
                سامانه‌ای هوشمند برای کشف، ارزیابی و مدیریت بهترین مکان‌های
                تفریحی، رستوران‌ها، کافه‌ها و مراکز گردشگری شهر مشهد.
              </p>
              <div className="hero-buttons">
                <button className="btn-large btn-primary" onClick={handleEnterSite}>
                  شروع کنید
                </button>
                <button className="btn-large btn-outline" onClick={() => navigate("/aboutus")}>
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

      {/* Value Props — icon circle row */}
      <section className="value-props">
        <div className="container">
          <div className="value-props-grid">
            {valueProps.map((item, idx) => (
              <div className="value-prop" key={idx}>
                <div className="value-prop-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="categories">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">دسته‌بندی‌ها</span>
            <h2>دسته‌بندی مکان‌ها</h2>
            <p>انتخاب کنید و کشف کنید</p>
          </div>
          <div className="categories-grid">
            {categories.map((cat, idx) => (
              <div className="category-card" key={idx}>
                <div className="category-icon">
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

      {/* Services — dark split section */}
      <section className="services">
        <div className="container">
          <div className="services-grid">
            <div className="services-text">
              <span className="section-eyebrow">چطور کار می‌کنیم</span>
              <h2>همه‌ی امکانات کجا برم در یک اپلیکیشن</h2>
              <p>
                از جست‌وجوی هوشمند تا نظرات واقعی کاربران؛ همه چیز رو کنار هم
                گذاشتیم تا انتخاب بهترین مکان برات چند ثانیه بیشتر طول نکشه.
              </p>
              <ul className="services-list">
                {serviceItems.map((item, idx) => (
                  <li key={idx}>
                    <span className="check">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <button className="btn-large btn-primary" onClick={handleEnterSite}>
                مشاهده مکان‌ها
              </button>
            </div>

            <div className="services-visual">
              <div className="mock-card mock-card-back"></div>
              <div className="mock-card mock-card-front">
                <div className="mock-pin">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <h4>کافه شماره ۱</h4>
                <div className="mock-line"></div>
                <div className="mock-line short"></div>
                <div className="mock-rating">
                  ★★★★★ <span style={{ color: "#aab4c7" }}>۴.۸</span>
                </div>
                <div className="mock-badge">
                  <span className="dot"></span>
                  باز است
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <div className="container">
          <div className="cta-content">
            <h2>آماده شروع هستید؟</h2>
            <p>همین الان عضو شوید و مکان‌های جذاب شهرتون رو کشف کنید</p>
            <button className="btn-large" onClick={handleEnterSite}>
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