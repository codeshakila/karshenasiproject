import React from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../../services/authService';
import '../../styles/header.css';

const Header = () => {
  const navigate = useNavigate();
  const isAuthenticated = authService.isAuthenticated();

  const handleLogout = async () => {
    try {
      await authService.logout();
      navigate('/landing');
    } catch (error) {
      console.error('خطا در خروج:', error);
    }
  };

  return (
    <header className="app-header">
      <div className="header-container">
        <div className="header-right">
          <div className="logo" onClick={() => navigate('/home')}>
            <svg className="logo-icon" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
            </svg>
            کجا برم؟
          </div>
          <nav className="header-nav">
            <a href="/home" className="nav-link">خانه</a>
            {isAuthenticated && (
              <a href="/locations" className="nav-link">اکسپلور</a>
            )}
            <a href="/trips" className="nav-link">پلن سفر</a>
            <a href="/faves" className="nav-link">علاقه‌مندی‌ها</a>
            <a href="/travel-history" className="nav-link">سابقه</a>
            <a href="/aboutus" className="nav-link">درباره ما</a>
            <a href="/contact" className="nav-link">تماس با ما</a>

          </nav>
        </div>

        <div className="header-left">
          {isAuthenticated && (
            <>
              <button className="btn-icon" onClick={() => navigate('/profile/customer')} title="پروفایل">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                </svg>
              </button>
              <button className="btn-icon btn-logout" onClick={handleLogout} title="خروج">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z"/>
                </svg>
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
