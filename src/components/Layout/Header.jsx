import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../../services/authService';
import '../../styles/header.css';

const Header = () => {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(() => authService.isAuthenticated());

  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      if (offset > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleLogout = async () => {
    try {
      await authService.logout();
    } catch (error) {
      console.error('خطا در خروج:', error);
    } finally {
      // حتی اگر بک‌اند توکن را قبلاً منقضی کرده باشد، نشست محلی هم باید بسته شود.
      authService.clearLocalSession();
      setIsAuthenticated(false);
      setMobileMenuOpen(false);
      navigate('/home', { replace: true });
    }
  };

  const handleProtectedNavigation = (event, path, featureName) => {
    event.preventDefault();

    if (authService.isAuthenticated()) {
      navigate(path);
      return;
    }

    navigate(`/login?next=${encodeURIComponent(path)}`, {
      state: {
        authMessage: `برای استفاده از ${featureName} ابتدا وارد حساب کاربری خود شوید.`,
      },
    });
  };

  return (
    <header className={`app-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="header-container">
        {/* Logo - Right Side */}
        <div className="header-logo" onClick={() => navigate('/home')}>
          <svg className="logo-icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
          </svg>
          <span className="logo-text">کجا برم؟</span>
        </div>

        {/* Navigation - Center */}
        <nav className={`header-nav ${mobileMenuOpen ? 'mobile-open' : ''}`}>
          <a href="/home" className="nav-link">خانه</a>
          <a href="/explore" className="nav-link">اکسپلور</a>
          <a href="/trips" className="nav-link" onClick={(event) => handleProtectedNavigation(event, "/trips", "پلن سفر")}>پلن سفر</a>
          <a href="/faves" className="nav-link" onClick={(event) => handleProtectedNavigation(event, "/faves", "علاقه‌مندی‌ها")}>علاقه‌مندی‌ها</a>
          <a href="/travel-history" className="nav-link" onClick={(event) => handleProtectedNavigation(event, "/travel-history", "سابقه سفرها")}>سابقه</a>
          <a href="/aboutus" className="nav-link">درباره ما</a>
          <a href="/contact" className="nav-link">تماس با ما</a>
        </nav>

        {/* User Actions - Left Side */}
        <div className="header-actions">
          {isAuthenticated ? (
            <>
              <button 
                className="btn-icon" 
                onClick={() => navigate('/profile/customer')} 
                title="پروفایل"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="12" cy="7" r="4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <button 
                className="btn-icon btn-logout" 
                onClick={handleLogout} 
                title="خروج"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <polyline points="16 17 21 12 16 7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <line x1="21" y1="12" x2="9" y2="12" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </>
          ) : (
            <>
              <button
                className="btn-signup"
                onClick={() => navigate('/signup')}
              >
                ثبت‌نام
              </button>
              <button
                className="btn-login"
                onClick={() => navigate('/login')}
              >
                ورود
              </button>
            </>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="mobile-menu-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="منوی موبایل"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
            {mobileMenuOpen ? (
              <path d="M6 18L18 6M6 6l12 12" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            ) : (
              <>
                <line x1="3" y1="12" x2="21" y2="12" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <line x1="3" y1="6" x2="21" y2="6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <line x1="3" y1="18" x2="21" y2="18" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </>
            )}
          </svg>
        </button>
      </div>
    </header>
  );
};

export default Header;
