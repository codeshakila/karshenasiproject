// src/components/Auth/Logout.jsx

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../../services/authService';
import { getFriendlyErrorMessage } from '../../services/apiClient';

const Logout = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleLogout = async () => {
    setLoading(true);
    setMessage('');
    setError('');

    try {
      await authService.logout();
      
      // نمایش پیام موفقیت
      setMessage('خروج با موفقیت انجام شد');
      
      // پاک کردن تمام داده‌های کاربر از localStorage
      localStorage.clear();
      
      // انتقال به صفحه ورود بعد از 1.5 ثانیه
      setTimeout(() => {
        navigate('/home');
      }, 1500);

    } catch (err) {
      console.error('Logout error:', err);
      setError(getFriendlyErrorMessage(err, 'خروج از حساب انجام نشد؛ نشست محلی شما پاک شد و می‌توانید دوباره وارد شوید.'));
      
      // حتی در صورت خطا، کاربر را خارج کن
      localStorage.clear();
      setTimeout(() => {
        navigate('/home');
      }, 2000);
    } finally {
      setLoading(false);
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

        {message && (
          <div className="success-message" style={{
            padding: '12px',
            marginBottom: '20px',
            backgroundColor: '#d4edda',
            color: '#155724',
            borderRadius: '8px',
            border: '1px solid #c3e6cb'
          }}>
            {message}
          </div>
        )}

        {error && (
          <div className="error-message" style={{
            padding: '12px',
            marginBottom: '20px'
          }}>
            {error}
          </div>
        )}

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
