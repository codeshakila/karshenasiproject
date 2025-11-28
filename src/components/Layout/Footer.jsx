import React from 'react';
import '../../styles/footer.css';

const Footer = () => {
  return (
    <footer className="app-footer">
      <div className="footer-container">
        <div className="footer-section">
          <h4>درباره ما</h4>
          <p>راهنمای مکان‌های تفریحی و گردشگری</p>
        </div>

        <div className="footer-section">
          <h4>لینک‌های مفید</h4>
          <ul>
            <li><a href="/about">درباره ما</a></li>
            <li><a href="/contact">تماس با ما</a></li>
            <li><a href="/terms">قوانین و مقررات</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>تماس با ما</h4>
          <p>📧 info@kojaberam.com</p>
          <p>📞 021-12345678</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 کجا برم؟ - تمامی حقوق محفوظ است</p>
      </div>
    </footer>
  );
};

export default Footer;
