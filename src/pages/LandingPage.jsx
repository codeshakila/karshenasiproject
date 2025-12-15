import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/landing.css';

const LandingPage = () => {
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate('/login?type=serviceuser');
  };

  const handleSignup = () => {
    navigate('/signup?type=serviceuser');
  };

  // دسته‌بندی‌های واقعی مکان‌ها
  const categories = [
    { name: 'پارک‌ها', count: '25+', color: '#DC2626', icon: 'M12 2C8 2 4 6 4 12C4 18 12 24 12 24C12 24 20 18 20 12C20 6 16 2 12 2Z' },
    { name: 'رستوران‌ها', count: '50+', color: '#EF4444', icon: 'M3 3H21V21H3V3Z' },
    { name: 'کافه‌ها', count: '30+', color: '#F87171', icon: 'M12 2L2 7L12 12L22 7L12 2Z' },
    { name: 'موزه‌ها', count: '15+', color: '#DC2626', icon: 'M4 4H20V20H4V4Z' },
    { name: 'مراکز خرید', count: '20+', color: '#EF4444', icon: 'M3 3L5 17H19L21 3H3Z' },
    { name: 'طبیعت‌گردی', count: '18+', color: '#F87171', icon: 'M12 2L2 12L12 22L22 12L12 2Z' }
  ];

  return (
    <div className="landing-page">
      {/* Animated Background */}
      <div className="animated-bg">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
      </div>

      {/* Navigation */}
      <nav className="navbar">
        <div className="container">
          <div className="navbar-content">
            <div className="logo">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <path d="M16 4L4 12L16 20L28 12L16 4Z" fill="#DC2626"/>
                <path d="M4 20L16 28L28 20" stroke="#DC2626" strokeWidth="2"/>
              </svg>
              <span>کجا برم؟</span>
            </div>
            <div className="nav-actions">
              <button className="btn-outline" onClick={handleLogin}>
                ورود
              </button>
              <button className="btn-primary" onClick={handleSignup}>
                ثبت نام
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
                سامانه‌ای هوشمند برای کشف، ارزیابی و مدیریت بهترین مکان‌های تفریحی، 
                رستوران‌ها، کافه‌ها و مراکز گردشگری شهر مشهد. با نظرات واقعی کاربران، 
                تجربه‌ای متفاوت را آغاز کنید.
              </p>
              <div className="hero-buttons">
                <button className="btn-large btn-primary" onClick={handleSignup}>
                  <span>شروع کنید</span>
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M12 4L8 10L12 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </button>
                <button className="btn-large btn-outline">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="2"/>
                    <path d="M8 8L12 10L8 12V8Z" fill="currentColor"/>
                  </svg>
                  <span>درباره ما</span>
                </button>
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

      {/* About Section */}
      <section className="about-section">
        <div className="container">
          <div className="about-content">
            <h2 className="section-title">درباره ما</h2>
            <p className="about-text">
              «کجا برم؟» یک پلتفرم جامع و نوآورانه است که با هدف تسهیل انتخاب و 
              کشف بهترین مکان‌های تفریحی و گردشگری در شهر مشهد طراحی شده است. 
              ما باور داریم که هر سفر و هر لحظه تفریحی باید با بهترین تجربه همراه باشد.
            </p>
            <p className="about-text">
              با استفاده از فناوری‌های روز و تجربه کاربری بهینه، ما به کاربران کمک می‌کنیم 
              تا به راحتی مکان‌های مورد علاقه خود را کشف کنند، نظرات واقعی دیگران را مطالعه 
              کرده و تصمیم‌های آگاهانه‌تری بگیرند.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features">
        <div className="container">
          <div className="section-header">
            <h2>چرا کجا برم؟</h2>
            <p>همه چیزی که برای انتخاب بهترین مکان نیاز دارید</p>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <path d="M16 4C10 4 6 10 6 16C6 24 16 30 16 30C16 30 26 24 26 16C26 10 22 4 16 4Z" stroke="currentColor" strokeWidth="2"/>
                  <circle cx="16" cy="16" r="3" fill="currentColor"/>
                </svg>
              </div>
              <h3>جستجوی هوشمند</h3>
              <p>با نقشه تعاملی و فیلترهای پیشرفته، دقیقاً آنچه می‌خواهید را پیدا کنید</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <path d="M16 2L19.5 12.5L30 16L19.5 19.5L16 30L12.5 19.5L2 16L12.5 12.5L16 2Z" fill="currentColor"/>
                </svg>
              </div>
              <h3>امتیازدهی واقعی</h3>
              <p>نظرات و امتیازات کاربران واقعی را ببینید و تجربه خود را به اشتراک بگذارید</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <path d="M4 16L12 8L20 16L28 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M4 24L12 16L20 24L28 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </div>
              <h3>مسیریابی آسان</h3>
              <p>با یک کلیک به بهترین مسیر دسترسی پیدا کنید و زمان خود را ذخیره کنید</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <rect x="6" y="6" width="20" height="20" rx="2" stroke="currentColor" strokeWidth="2"/>
                  <path d="M12 6V2M20 6V2M6 12H26" stroke="currentColor" strokeWidth="2"/>
                </svg>
              </div>
              <h3>رزرو آنلاین</h3>
              <p>برای مکان‌های پرطرفدار، از قبل رزرو کنید و بدون نگرانی لذت ببرید</p>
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
                <div className="category-icon" style={{color: cat.color}}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d={cat.icon} stroke="currentColor" strokeWidth="2"/>
                  </svg>
                </div>
                <h3>{cat.name}</h3>
                <span className="category-count" style={{color: cat.color}}>{cat.count}</span>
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
            <p>همین الان عضو شوید و دنیایی از مکان‌های جذاب را کشف کنید</p>
            <button className="btn-large btn-primary" onClick={handleSignup}>
              <span>ثبت نام رایگان</span>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M12 4L8 10L12 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-col">
              <div className="footer-logo">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <path d="M16 4L4 12L16 20L28 12L16 4Z" fill="#DC2626"/>
                  <path d="M4 20L16 28L28 20" stroke="#DC2626" strokeWidth="2"/>
                </svg>
                <span>کجا برم؟</span>
              </div>
              <p>پلتفرم جامع معرفی و مدیریت مکان‌های تفریحی شهر مشهد</p>
            </div>
            <div className="footer-col">
              <h4>دسترسی سریع</h4>
              <ul>
                <li><a href="#features">امکانات</a></li>
                <li><a href="#categories">دسته‌بندی‌ها</a></li>
                <li><a href="#about">درباره ما</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>پشتیبانی</h4>
              <ul>
                <li><a href="#help">راهنما</a></li>
                <li><a href="#contact">تماس با ما</a></li>
                <li><a href="#faq">سوالات متداول</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>ارتباط با ما</h4>
              <ul>
                <li>ایمیل: info@kojaberem.com</li>
                <li>تلفن: 051-12345678</li>
                <li>آدرس: مشهد، خیابان امام رضا</li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>تمامی حقوق محفوظ است © 1404 کجا برم؟</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
