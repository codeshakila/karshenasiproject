import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "../../styles/footer.css";

const Footer = () => {
  const navigate = useNavigate();

  return (
    <footer className="app-footer">
      <div className="footer-container">
        {/* بخش اصلی */}
        <div className="footer-main">
          {/* لوگو و توضیحات */}
          <div className="footer-brand">
            <button
              type="button"
              className="footer-logo"
              onClick={() => navigate("/home")}
              aria-label="رفتن به صفحه اصلی"
            >
              <svg
                className="footer-logo-icon"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
              </svg>
              <span className="footer-logo-text">کجا برم؟</span>
            </button>
            <p className="footer-description">
              راهنمای جامع مکان‌های تفریحی و گردشگری ایران
              <br />
              بهترین تجربه سفر را با ما بسازید
            </p>
          </div>

          {/* لینک‌های سریع */}
          {/* <div className="footer-links">
            <h4 className="footer-title">دسترسی سریع</h4>
            <ul className="footer-list">
              <li>
                <a href="/home">خانه</a>
              </li>
              <li>
                <a href="/explore">اکسپلور</a>
              </li>
              <li>
                <a href="/trips">پلن سفر</a>
              </li>
              <li>
                <a href="/faves">علاقه‌مندی‌ها</a>
              </li>
              <li>
                <a href="/travel-history">سابقه سفرها</a>
              </li>
            </ul>
          </div> */}

          {/* اطلاعات */}
          <div className="footer-links">
            <h4 className="footer-title">اطلاعات</h4>
            <ul className="footer-list">
              <li>
                <Link to="/aboutus">درباره ما</Link>
              </li>
              <li>
                <Link to="/contact">تماس با ما</Link>
              </li>
            </ul>
          </div>

          {/* تماس با ما */}
          <div className="footer-contact">
            <h4 className="footer-title">تماس با ما</h4>
            <div className="contact-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path
                  d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <polyline
                  points="22,6 12,13 2,6"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <a href="mailto:info@kojaberam.com">info@kojaberam.com</a>
            </div>
            <div className="contact-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path
                  d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <a href="tel:02112345678">021-12345678</a>
            </div>
            <div className="contact-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path
                  d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle
                  cx="12"
                  cy="10"
                  r="3"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>تهران، ایران</span>
            </div>
          </div>
        </div>

        {/* خط جداکننده */}
        <div className="footer-divider"></div>

        {/* پایین فوتر */}
        <div className="footer-bottom">
          <p className="footer-copyright">
            © {new Date().getFullYear()} کجا برم؟ - تمامی حقوق محفوظ است
          </p>
        </div>
      </div>

      {/* دکمه بازگشت به بالا */}
      <button
        className="back-to-top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="بازگشت به بالا"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path
            d="M18 15l-6-6-6 6"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </footer>
  );
};

export default Footer;
