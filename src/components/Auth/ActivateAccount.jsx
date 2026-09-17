// src/components/Auth/ActivateAccount.jsx
import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import authService from '../../services/authService';
import { getFriendlyErrorMessage } from '../../services/apiClient';

const ActivateAccount = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const activateAccount = async () => {
      // گرفتن کد از query parameter
      const code = searchParams.get('email_active_code');

      if (!code) {
        setError('کد فعال‌سازی نامعتبر است.');
        setLoading(false);
        return;
      }

      try {
        await authService.activateAccount(code);
        setSuccess(true);
        
        // بعد از 3 ثانیه به صفحه لاگین برو
        setTimeout(() => {
          navigate('/login');
        }, 3000);
      } catch (err) {
        setError(
          getFriendlyErrorMessage(err, 'فعال‌سازی حساب کاربری انجام نشد. کد فعال‌سازی را بررسی کنید یا دوباره کد بگیرید.')
        );
      } finally {
        setLoading(false);
      }
    };

    activateAccount();
  }, [searchParams, navigate]);

  return (
    <div className="auth-container">
      <div className="auth-box">
        <div className="auth-header">
          <div className="logo">کجا برم؟</div>
          <h2 className="auth-title">فعال‌سازی حساب کاربری</h2>
        </div>

        {loading && (
          <div style={{ textAlign: 'center', padding: '40px 0' }}>
            <div className="loading-spinner" style={{ 
              width: '50px', 
              height: '50px', 
              margin: '0 auto', 
              borderWidth: '4px',
              borderColor: '#667eea',
              borderTopColor: 'transparent',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite'
            }}></div>
            <p style={{ marginTop: '20px', color: '#6b7280', fontSize: '1.1rem' }}>
              در حال فعال‌سازی حساب کاربری...
            </p>
          </div>
        )}

        {success && (
          <div style={{ textAlign: 'center', padding: '40px 0' }}>
            <div style={{ fontSize: '5rem', marginBottom: '1rem' }}>✅</div>
            <div className="success-message" style={{ 
              background: '#d1fae5',
              color: '#065f46',
              padding: '1.5rem',
              borderRadius: '12px',
              fontSize: '1.1rem',
              marginBottom: '1rem'
            }}>
              حساب کاربری شما با موفقیت فعال شد!
            </div>
            <p style={{ color: '#6b7280', marginTop: '1rem' }}>
              در حال انتقال به صفحه ورود...
            </p>
          </div>
        )}

        {error && (
          <div style={{ textAlign: 'center', padding: '40px 0' }}>
            <div style={{ fontSize: '5rem', marginBottom: '1rem' }}>❌</div>
            <div className="error-message" style={{
              marginBottom: '1.5rem',
              fontSize: '1.1rem'
            }}>
              {error}
            </div>
            <div className="auth-footer">
              <Link to="/login" className="btn btn-primary" style={{ 
                display: 'inline-block',
                textDecoration: 'none'
              }}>
                بازگشت به صفحه ورود
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ActivateAccount;
