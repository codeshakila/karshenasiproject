import React from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../../services/authService';

const Header = () => {
  const navigate = useNavigate();
  const isAuthenticated = authService.isAuthenticated();

  const handleLogout = async () => {
    try {
      await authService.logout();
      navigate('/login');
    } catch (error) {
      console.error('خطا در خروج:', error);
    }
  };

  return (
    <header className="app-header">
      <div className="header-container">
        <div className="header-right">
          <div className="logo" onClick={() => navigate('/home')}>
            🗺️ کجا برم؟
          </div>
          <nav className="header-nav">
            <a href="/home" className="nav-link">خانه</a>
            <a href="/favorites" className="nav-link">علاقه‌مندی‌ها</a>
            <a href="/trips" className="nav-link">سفرهای من</a>
          </nav>
        </div>

        <div className="header-left">
          {isAuthenticated ? (
            <>
              <button className="btn-icon" onClick={() => navigate('/profile')}>
                👤
              </button>
              <button className="btn-icon" onClick={handleLogout}>
                🚪
              </button>
            </>
          ) : (
            <button className="btn btn-primary" onClick={() => navigate('/login')}>
              ورود
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
