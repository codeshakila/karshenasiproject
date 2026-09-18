// src/components/Auth/Logout.jsx

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../../services/authService';

const Logout = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    setLoading(true);

    try {
      await authService.logout();
    } catch (err) {
      console.error('Logout error:', err);
    } finally {
      authService.clearLocalSession();
      setLoading(false);
      navigate('/home', { replace: true });
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box" style={{ textAlign: 'center' }}>
        <div className="auth-header">
          <div className="logo">کجا برم؟</div>
          <h2 className="auth-title">خروج از حساب کاربری</h2>
          <p className="auth-subtitle">آیا مطمئن هستید که می‌خواهید خارج شوید؟</p>
        </div>

        <button 
          onClick={handleLogout} 
          className="btn btn-primary loading-button"
          disabled={loading}
          style={{ 
            marginBottom: '15px',
            backgroundColor: '#dc3545',
            borderColor: '#dc3545'
          }}
        >
          {loading ? (
            <>
              در حال خروج...
              <span className="loading-spinner"></span>
            </>
          ) : (
            'خروج از حساب'
          )}
        </button>

        <button 
          onClick={() => navigate(-1)} 
          className="btn"
          disabled={loading}
          style={{ 
            backgroundColor: '#6c757d',
            color: 'white',
            border: 'none'
          }}
        >
          انصراف
        </button>

        <div className="auth-footer" style={{ marginTop: '20px' }}>
          <a href="/home" className="auth-link">بازگشت به صفحه اصلی</a>
        </div>
      </div>
    </div>
  );
};

export default Logout;
