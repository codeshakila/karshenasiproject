import React from 'react';
import '../../styles/layout.css';

const Footer = () => {
  return (
    <footer className="main-footer">
      <div className="footer-container">
        <div className="footer-section">
          <div className="footer-logo">کجا برم؟</div>
          <p className="footer-desc">
            پلتفرم جامع معرفی مکان‌های گردشگری و خدمات مشهد
          </p>
        </div>
        
        <div className="footer-section">
          <h3 className="footer-title">دسترسی سریع</h3>
          <ul className="footer-links">
            <li><a href="/about">درباره ما</a></li>
            <li><a href="/contact">تماس با ما</a></li>
            <li><a href="/faq">سوالات متداول</a></li>
            <li><a href="/terms">قوانین و مقررات</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3 className="footer-title">خدمات</h3>
          <ul className="footer-links">
            <li><a href="/services/hotels">هتل‌ها</a></li>
            <li><a href="/services/restaurants">رستوران‌ها</a></li>
            <li><a href="/services/tours">تورها</a></li>
            <li><a href="/services/attractions">جاذبه‌ها</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3 className="footer-title">تماس با ما</h3>
          <ul className="footer-contact">
            <li>📞 تلفن: ۰۵۱-۳۸۴۵۶۷۸۹</li>
            <li>📧 ایمیل: info@kojaberam.ir</li>
            <li>📍 آدرس: مشهد، خیابان امام رضا</li>
          </ul>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>© ۱۴۰۴ تمامی حقوق محفوظ است - کجا برم؟</p>
      </div>
    </footer>
  );
};

export default Footer;
