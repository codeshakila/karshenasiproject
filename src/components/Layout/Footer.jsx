import React from "react";
import { useNavigate } from "react-router-dom";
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
            <div className="footer-logo" onClick={() => navigate("/home")}>
              <svg
                className="footer-logo-icon"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
              </svg>
              <span className="footer-logo-text">کجا برم؟</span>
            </div>
            <p className="footer-description">
              راهنمای جامع مکان‌های تفریحی و گردشگری ایران
              <br />
              بهترین تجربه سفر را با ما بسازید
            </p>
            {/* شبکه‌های اجتماعی */}
            <div className="footer-social">
              <a href="#" className="social-link" aria-label="اینستاگرام">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path
                    d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <circle cx="17.5" cy="6.5" r="1.5" />
                </svg>
              </a>
              <a href="#" className="social-link" aria-label="تلگرام">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 0 0-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z" />
                </svg>
              </a>
              <a href="#" className="social-link" aria-label="توییتر">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
                </svg>
              </a>
            </div>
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
                <a href="/aboutus">درباره ما</a>
              </li>
              <li>
                <a href="/contact">تماس با ما</a>
              </li>
              <li>
                <a href="/terms">قوانین و مقررات</a>
              </li>
              <li>
                <a href="/privacy">حریم خصوصی</a>
              </li>
              <li>
                <a href="/faq">سوالات متداول</a>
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
            © 2025 کجا برم؟ - تمامی حقوق محفوظ است
          </p>
          <div className="footer-bottom-links">
            <a href="/terms">شرایط استفاده</a>
            <span className="separator">•</span>
            <a href="/privacy">حریم خصوصی</a>
            <span className="separator">•</span>
            <a href="/sitemap">نقشه سایت</a>
          </div>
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
