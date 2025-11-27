// src/pages/LandingPage.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/landing.css';

const LandingPage = () => {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authAction, setAuthAction] = useState(''); // 'login' or 'signup'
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

  const features = [
    {
      icon: '🗺️',
      title: 'جستجوی هوشمند',
      description: 'با استفاده از نقشه تعاملی، بهترین مکان‌های تفریحی مشهد را پیدا کنید'
    },
    {
      icon: '⭐',
      title: 'امتیازدهی و نظرات',
      description: 'تجربیات خود را با دیگران به اشتراک بگذارید و از نظرات آنها استفاده کنید'
    },
    {
      icon: '📍',
      title: 'مسیریابی دقیق',
      description: 'با یک کلیک، بهترین مسیر تا مقصد مورد نظر خود را پیدا کنید'
    },
    {
      icon: '🏪',
      title: 'ثبت کسب‌وکار',
      description: 'صاحبان کسب‌وکار می‌توانند مکان خود را به راحتی ثبت و مدیریت کنند'
    }
  ];

  const categories = [
    { name: 'پارک‌ها', count: '25+', color: '#4CAF50' },
    { name: 'رستوران‌ها', count: '50+', color: '#FF9800' },
    { name: 'کافه‌ها', count: '30+', color: '#795548' },
    { name: 'موزه‌ها', count: '15+', color: '#9C27B0' },
    { name: 'مراکز خرید', count: '20+', color: '#2196F3' },
    { name: 'طبیعت‌گردی', count: '18+', color: '#8BC34A' }
  ];

  return (
    <div className="landing-page">
      {/* Navigation Bar */}
      <nav className="landing-nav">
        <div className="nav-container">
          <div className="nav-logo">
            <h2>مشهد گردی</h2>
          </div>
          <div className="nav-buttons">
            <button 
              className="nav-btn btn-login" 
              onClick={() => handleAuthClick('login')}
            >
              ورود
            </button>
            <button 
              className="nav-btn btn-signup" 
              onClick={() => handleAuthClick('signup')}
            >
              ثبت‌نام
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            راهنمای کامل مکان‌های تفریحی مشهد
          </h1>
          <p className="hero-subtitle">
            بهترین پارک‌ها، رستوران‌ها، کافه‌ها و مراکز تفریحی مشهد را کشف کنید
          </p>
          <div className="hero-buttons">
            <button 
              className="hero-btn primary"
              onClick={() => handleAuthClick('signup')}
            >
              همین الان شروع کنید
            </button>
            <button className="hero-btn secondary">
              بیشتر بدانید
            </button>
          </div>
        </div>
        <div className="hero-image">
          <div className="map-preview">
            <div className="map-placeholder"></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="section-container">
          <h2 className="section-title">امکانات ویژه</h2>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <div className="section-container">
          <h2 className="section-title">دسته‌بندی مکان‌ها</h2>
          <div className="categories-grid">
            {categories.map((category, index) => (
              <div 
                key={index} 
                className="category-card"
                style={{ borderTopColor: category.color }}
              >
                <h3 className="category-name">{category.name}</h3>
                <span className="category-count">{category.count}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works-section">
        <div className="section-container">
          <h2 className="section-title">چگونه کار می‌کند؟</h2>
          <div className="steps-container">
            <div className="step">
              <div className="step-number">1</div>
              <h3 className="step-title">ثبت‌نام کنید</h3>
              <p className="step-description">
                به عنوان کاربر یا ارائه‌دهنده خدمات ثبت‌نام کنید
              </p>
            </div>
            <div className="step-arrow">←</div>
            <div className="step">
              <div className="step-number">2</div>
              <h3 className="step-title">جستجو کنید</h3>
              <p className="step-description">
                مکان‌های تفریحی مورد علاقه خود را پیدا کنید
              </p>
            </div>
            <div className="step-arrow">←</div>
            <div className="step">
              <div className="step-number">3</div>
              <h3 className="step-title">تجربه کنید</h3>
              <p className="step-description">
                از بهترین مکان‌های مشهد لذت ببرید
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* User Types Section */}
      <section className="user-types-section">
        <div className="section-container">
          <h2 className="section-title">برای هر کسی چیزی داریم</h2>
          <div className="user-types-grid">
            <div className="user-type-card">
              <h3 className="user-type-title">کاربران</h3>
              <ul className="user-type-list">
                <li>دسترسی به هزاران مکان تفریحی</li>
                <li>امتیازدهی و نظردهی</li>
                <li>ذخیره مکان‌های مورد علاقه</li>
                <li>دریافت پیشنهادات شخصی‌سازی شده</li>
              </ul>
              <button 
                className="user-type-btn"
                onClick={() => handleAuthClick('signup')}
              >
                شروع به عنوان کاربر
              </button>
            </div>
            <div className="user-type-card highlighted">
              <h3 className="user-type-title">ارائه‌دهندگان خدمات</h3>
              <ul className="user-type-list">
                <li>ثبت و مدیریت کسب‌وکار</li>
                <li>دریافت بازخورد مشتریان</li>
                <li>افزایش دیده‌شدن کسب‌وکار</li>
                <li>پنل مدیریت اختصاصی</li>
              </ul>
              <button 
                className="user-type-btn"
                onClick={() => handleAuthClick('signup')}
              >
                شروع به عنوان ارائه‌دهنده
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="section-container">
          <div className="stats-grid">
            <div className="stat-card">
              <h3 className="stat-number">150+</h3>
              <p className="stat-label">مکان تفریحی</p>
            </div>
            <div className="stat-card">
              <h3 className="stat-number">500+</h3>
              <p className="stat-label">کاربر فعال</p>
            </div>
            <div className="stat-card">
              <h3 className="stat-number">1000+</h3>
              <p className="stat-label">نظر و امتیاز</p>
            </div>
            <div className="stat-card">
              <h3 className="stat-number">50+</h3>
              <p className="stat-label">ارائه‌دهنده خدمات</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2 className="cta-title">آماده شروع هستید؟</h2>
          <p className="cta-subtitle">
            همین الان عضو شوید و از امکانات ویژه بهره‌مند شوید
          </p>
          <button 
            className="cta-button"
            onClick={() => handleAuthClick('signup')}
          >
            ثبت‌نام رایگان
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="footer-container">
          <div className="footer-grid">
            <div className="footer-column">
              <h4 className="footer-title">درباره ما</h4>
              <p className="footer-text">
                پلتفرم جامع معرفی و مدیریت مکان‌های تفریحی شهر مشهد
              </p>
            </div>
            <div className="footer-column">
              <h4 className="footer-title">لینک‌های مفید</h4>
              <ul className="footer-links">
                <li><a href="#features">امکانات</a></li>
                <li><a href="#categories">دسته‌بندی‌ها</a></li>
                <li><a href="#how-it-works">نحوه استفاده</a></li>
              </ul>
            </div>
            <div className="footer-column">
              <h4 className="footer-title">تماس با ما</h4>
              <ul className="footer-contact">
                <li>ایمیل: info@mashhad-tour.com</li>
                <li>تلفن: 051-12345678</li>
                <li>آدرس: مشهد، خیابان امام رضا</li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 1404 مشهد گردی. تمامی حقوق محفوظ است.</p>
          </div>
        </div>
      </footer>

      {/* Auth Type Modal */}
      {showAuthModal && (
        <div className="modal-overlay" onClick={() => setShowAuthModal(false)}>
          <div className="auth-modal" onClick={(e) => e.stopPropagation()}>
            <button 
              className="modal-close"
              onClick={() => setShowAuthModal(false)}
            >
              ×
            </button>
            <h3 className="modal-title">
              {authAction === 'login' ? 'ورود به عنوان' : 'ثبت‌نام به عنوان'}
            </h3>
            <div className="modal-buttons">
              <button 
                className="modal-btn customer"
                onClick={() => handleUserTypeSelect('serviceuser')}
              >
                <div className="modal-btn-icon">👤</div>
                <div className="modal-btn-text">
                  <h4>کاربر</h4>
                  <p>جستجو و بازدید از مکان‌ها</p>
                </div>
              </button>
              <button 
                className="modal-btn provider"
                onClick={() => handleUserTypeSelect('serviceprovider')}
              >
                <div className="modal-btn-icon">🏪</div>
                <div className="modal-btn-text">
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
