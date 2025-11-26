import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../../styles/layout.css';

const Header = ({ userType }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <header className="main-header">
      <div className="header-container">
        <div className="header-right">
          <div className="logo">کجا برم؟</div>
          <nav className="nav-menu">
            <a href="/dashboard" className="nav-link">داشبورد</a>
            <a href="/services" className="nav-link">خدمات</a>
            {userType === 'provider' && (
              <a href="/my-services" className="nav-link">خدمات من</a>
            )}
            <a href="/messages" className="nav-link">پیام‌ها</a>
          </nav>
          <nav className="header-nav">
            <a href="/home" className="nav-link">خانه</a>
            <a href="/my-locations" className="nav-link">مکان‌های من</a>
            <a href="/favorites" className="nav-link">علاقه‌مندی‌ها</a>
          </nav>
        </div>
        <div className="header-left">
          <a href="/profile" className="profile-link">پروفایل</a>
          <button onClick={handleLogout} className="btn-logout">
            خروج
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
