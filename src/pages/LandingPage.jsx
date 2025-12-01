import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/landing.css';

const LandingPage = () => {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authAction, setAuthAction] = useState('');
  const navigate = useNavigate();

  const handleAuthClick = (action) => {
    setAuthAction(action);
    setShowAuthModal(true);
  };

  const handleUserTypeSelect = (userType) => {
    setShowAuthModal(false);
    if (authAction === 'login') {
      navigate(`/login?type=${userType}`);
    } else {
      navigate(`/signup?type=${userType}`);
    }
  };

  return (
    <div className="landing-page">
      {/* Navigation */}
      <nav className="navbar">
        <div className="container">
          <div className="navbar-content">
            <div className="logo">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <path d="M16 4L4 12L16 20L28 12L16 4Z" fill="#6366F1"/>
                <path d="M4 20L16 28L28 20" stroke="#6366F1" strokeWidth="2"/>
              </svg>
              <span>مشهد گردی</span>
            </div>
            <div className="nav-actions">
              <button className="btn-outline" onClick={() => handleAuthClick('login')}>
                ورود
              </button>
              <button className="btn-primary" onClick={() => handleAuthClick('signup')}>
                ثبت نام
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-text">
              <h1 className="hero-title">
                راهنمای کامل
                <span className="gradient-text"> مکان‌های تفریحی </span>
                مشهد
              </h1>
              <p className="hero-description">
                بهترین پارک‌ها، رستوران‌ها، کافه‌ها و مراکز تفریحی مشهد را کشف کنید.
                با نظرات واقعی کاربران، تصمیم بهتری بگیرید.
              </p>
              <div className="hero-buttons">
                <button className="btn-large btn-primary" onClick={() => handleAuthClick('signup')}>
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
                  <span>مشاهده ویدیو</span>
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
            <div className="hero-visual">
              <div className="visual-card card-1">
                <div className="card-header">
                  <div className="card-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                      <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="#6366F1"/>
                      <path d="M2 17L12 22L22 17M2 12L12 17L22 12" stroke="#6366F1" strokeWidth="2"/>
                    </svg>
                  </div>
                  <span>پارک ملت</span>
                </div>
                <div className="card-rating">
                  <div className="stars">
                    <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                  </div>
                  <span className="rating-text">4.8</span>
                </div>
              </div>
              <div className="visual-card card-2">
                <div className="card-header">
                  <div className="card-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                      <rect x="3" y="3" width="18" height="18" rx="2" fill="#EC4899"/>
                    </svg>
                  </div>
                  <span>کافه رویال</span>
                </div>
                <div className="card-info">
                  <span>باز</span>
                  <span className="dot"></span>
                  <span>2 کیلومتر</span>
                </div>
              </div>
              <div className="visual-card card-3">
                <div className="card-users">
                  <div className="user-avatar" style={{backgroundColor: '#6366F1'}}>A</div>
                  <div className="user-avatar" style={{backgroundColor: '#EC4899'}}>B</div>
                  <div className="user-avatar" style={{backgroundColor: '#10B981'}}>C</div>
                  <span className="user-count">+25</span>
                </div>
                <span className="card-text">کاربران فعال</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features">
        <div className="container">
          <div className="section-header">
            <h2>چرا مشهد گردی؟</h2>
            <p>همه چیزی که برای انتخاب بهترین مکان نیاز دارید</p>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon" style={{backgroundColor: '#EEF2FF'}}>
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <path d="M16 4C10 4 6 10 6 16C6 24 16 30 16 30C16 30 26 24 26 16C26 10 22 4 16 4Z" stroke="#6366F1" strokeWidth="2"/>
                  <circle cx="16" cy="16" r="3" fill="#6366F1"/>
                </svg>
              </div>
              <h3>جستجوی هوشمند</h3>
              <p>با نقشه تعاملی و فیلترهای پیشرفته، دقیقاً آنچه می‌خواهید را پیدا کنید</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon" style={{backgroundColor: '#FEF2F2'}}>
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <path d="M16 2L19.5 12.5L30 16L19.5 19.5L16 30L12.5 19.5L2 16L12.5 12.5L16 2Z" fill="#EF4444"/>
                </svg>
              </div>
              <h3>امتیازدهی واقعی</h3>
              <p>نظرات و امتیازات کاربران واقعی را ببینید و تجربه خود را به اشتراک بگذارید</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon" style={{backgroundColor: '#F0FDF4'}}>
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <path d="M4 16L12 8L20 16L28 8" stroke="#10B981" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M4 24L12 16L20 24L28 16" stroke="#10B981" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </div>
              <h3>مسیریابی آسان</h3>
              <p>با یک کلیک به بهترین مسیر دسترسی پیدا کنید و زمان خود را ذخیره کنید</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon" style={{backgroundColor: '#FFF7ED'}}>
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <rect x="6" y="6" width="20" height="20" rx="2" stroke="#F97316" strokeWidth="2"/>
                  <path d="M12 6V2M20 6V2M6 12H26" stroke="#F97316" strokeWidth="2"/>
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
            {[
              { name: 'پارک‌ها', count: '25+', color: '#10B981', icon: 'M12 2C8 2 4 6 4 12C4 18 12 24 12 24C12 24 20 18 20 12C20 6 16 2 12 2Z' },
              { name: 'رستوران‌ها', count: '50+', color: '#F97316', icon: 'M3 3H21V21H3V3Z' },
              { name: 'کافه‌ها', count: '30+', color: '#8B5CF6', icon: 'M12 2L2 7L12 12L22 7L12 2Z' },
              { name: 'موزه‌ها', count: '15+', color: '#EC4899', icon: 'M4 4H20V20H4V4Z' },
              { name: 'مراکز خرید', count: '20+', color: '#3B82F6', icon: 'M3 3L5 17H19L21 3H3Z' },
              { name: 'طبیعت‌گردی', count: '18+', color: '#14B8A6', icon: 'M12 2L2 12L12 22L22 12L12 2Z' }
            ].map((cat, idx) => (
              <div className="category-card" key={idx}>
                <div className="category-icon" style={{backgroundColor: `${cat.color}15`, color: cat.color}}>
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
            <button className="btn-large btn-white" onClick={() => handleAuthClick('signup')}>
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
                  <path d="M16 4L4 12L16 20L28 12L16 4Z" fill="#6366F1"/>
                  <path d="M4 20L16 28L28 20" stroke="#6366F1" strokeWidth="2"/>
                </svg>
                <span>مشهد گردی</span>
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
                <li>ایمیل: info@mashhad-tour.com</li>
                <li>تلفن: 051-12345678</li>
                <li>آدرس: مشهد، خیابان امام رضا</li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>تمامی حقوق محفوظ است © 1404 مشهد گردی</p>
          </div>
        </div>
      </footer>

      {/* Modal */}
      {showAuthModal && (
        <div className="modal-overlay" onClick={() => setShowAuthModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowAuthModal(false)}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>
            <h3>{authAction === 'login' ? 'ورود به عنوان' : 'ثبت نام به عنوان'}</h3>
            <div className="modal-options">
              <button className="modal-option" onClick={() => handleUserTypeSelect('serviceuser')}>
                <div className="option-icon" style={{backgroundColor: '#EEF2FF'}}>
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <circle cx="16" cy="12" r="5" stroke="#6366F1" strokeWidth="2"/>
                    <path d="M7 26C7 21 11 18 16 18C21 18 25 21 25 26" stroke="#6366F1" strokeWidth="2"/>
                  </svg>
                </div>
                <div className="option-text">
                  <h4>کاربر</h4>
                  <p>جستجو و بازدید از مکان‌ها</p>
                </div>
              </button>
              <button className="modal-option" onClick={() => handleUserTypeSelect('serviceprovider')}>
                <div className="option-icon" style={{backgroundColor: '#FEF2F2'}}>
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <rect x="6" y="10" width="20" height="16" rx="2" stroke="#EF4444" strokeWidth="2"/>
                    <path d="M11 10V8C11 6 12 4 16 4C20 4 21 6 21 8V10" stroke="#EF4444" strokeWidth="2"/>
                  </svg>
                </div>
                <div className="option-text">
                  <h4>ارائه‌دهنده خدمات</h4>
                  <p>ثبت و مدیریت کسب‌وکار</p>
                </div>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LandingPage;
