import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email.trim()) {
      setError('ایمیل الزامی است');
      return;
    }

    if (!validateEmail(email)) {
      setError('ایمیل معتبر نیست');
      return;
    }

    setLoading(true);
    setError('');
    setSuccessMessage('');

    try {
      // API call for password reset
      // await authService.forgotPassword(email);
      
      setSuccessMessage('لینک بازیابی رمز عبور به ایمیل شما ارسال شد.');
      
      setTimeout(() => {
        navigate('/login');
      }, 3000);
    } catch (error) {
      setError('خطا در ارسال لینک بازیابی. لطفا دوباره تلاش کنید.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <div className="auth-header">
          <div className="logo">کجا برم؟</div>
          <h2 className="auth-title">بازیابی رمز عبور</h2>
          <p className="auth-subtitle">ایمیل خود را وارد کنید تا لینک بازیابی برایتان ارسال شود</p>
        </div>

        {successMessage && (
          <div className="success-message">{successMessage}</div>
        )}

        {error && (
          <div className="error-message">{error}</div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email" className="form-label">ایمیل</label>
            <input
              type="email"
              id="email"
              name="email"
              className="form-input"
              placeholder="example@email.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError('');
              }}
              disabled={loading}
            />
            {error && <span className="form-error">{error}</span>}
          </div>

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? (
              <>
                در حال ارسال...
                <span className="loading-spinner"></span>
              </>
            ) : (
              'ارسال لینک بازیابی'
            )}
          </button>
        </form>

        <div className="auth-footer">
          <a href="/login" className="auth-link">بازگشت به صفحه ورود</a>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
