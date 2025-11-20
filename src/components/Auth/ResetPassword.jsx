import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import authService from '../../services/authService';

const ResetPassword = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [formData, setFormData] = useState({
    username: '',
    oldPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [verified, setVerified] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
    setErrorMessage('');
  };

  const validate = () => {
    const newErrors = {};

    if (!verified) {
      if (!formData.username.trim()) {
        newErrors.username = 'نام کاربری الزامی است';
      }
      if (!formData.oldPassword) {
        newErrors.oldPassword = 'رمز عبور فعلی الزامی است';
      }
    } else {
      if (!formData.newPassword) {
        newErrors.newPassword = 'رمز عبور جدید الزامی است';
      } else if (formData.newPassword.length < 6) {
        newErrors.newPassword = 'رمز عبور باید حداقل ۶ کاراکتر باشد';
      }

      if (!formData.confirmPassword) {
        newErrors.confirmPassword = 'تکرار رمز عبور الزامی است';
      } else if (formData.newPassword !== formData.confirmPassword) {
        newErrors.confirmPassword = 'رمز عبور و تکرار آن یکسان نیستند';
      }
    }

    return newErrors;
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setVerifying(true);
    setErrorMessage('');

    try {
      await authService.verifyOldPassword(formData.username, formData.oldPassword);
      setVerified(true);
      setSuccessMessage('احراز هویت موفق! اکنون رمز عبور جدید را وارد کنید.');
    } catch (error) {
      setErrorMessage(error.message || 'نام کاربری یا رمز عبور اشتباه است.');
    } finally {
      setVerifying(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    setErrorMessage('');

    try {
      await authService.resetPassword(formData.username, formData.newPassword);
      setSuccessMessage('رمز عبور با موفقیت تغییر یافت!');
      
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (error) {
      setErrorMessage(error.message || 'خطا در تغییر رمز عبور.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <div className="auth-header">
          <div className="logo">کجا برم؟</div>
          <h2 className="auth-title">تغییر رمز عبور</h2>
          <p className="auth-subtitle">
            {!verified ? 'ابتدا هویت خود را تایید کنید' : 'رمز عبور جدید خود را وارد کنید'}
          </p>
        </div>

        {successMessage && (
          <div className="success-message">{successMessage}</div>
        )}

        {errorMessage && (
          <div className="error-message">{errorMessage}</div>
        )}

        {!verified ? (
          <form onSubmit={handleVerify}>
            <div className="form-group">
              <label htmlFor="username" className="form-label">نام کاربری</label>
              <input
                type="text"
                id="username"
                name="username"
                className="form-input"
                placeholder="نام کاربری خود را وارد کنید"
                value={formData.username}
                onChange={handleChange}
                disabled={verifying}
              />
              {errors.username && <span className="form-error">{errors.username}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="oldPassword" className="form-label">رمز عبور فعلی</label>
              <input
                type="password"
                id="oldPassword"
                name="oldPassword"
                className="form-input"
                placeholder="رمز عبور فعلی خود را وارد کنید"
                value={formData.oldPassword}
                onChange={handleChange}
                disabled={verifying}
              />
              {errors.oldPassword && <span className="form-error">{errors.oldPassword}</span>}
            </div>

            <button type="submit" className="btn btn-primary" disabled={verifying}>
              {verifying ? (
                <>
                  در حال بررسی...
                  <span className="loading-spinner"></span>
                </>
              ) : (
                'تایید هویت'
              )}
            </button>
          </form>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="newPassword" className="form-label">رمز عبور جدید</label>
                            <input
                type="password"
                id="newPassword"
                name="newPassword"
                className="form-input"
                placeholder="رمز عبور جدید خود را وارد کنید"
                value={formData.newPassword}
                onChange={handleChange}
                disabled={loading}
              />
              {errors.newPassword && <span className="form-error">{errors.newPassword}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword" className="form-label">تکرار رمز عبور جدید</label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                className="form-input"
                placeholder="رمز عبور جدید را دوباره وارد کنید"
                value={formData.confirmPassword}
                onChange={handleChange}
                disabled={loading}
              />
              {errors.confirmPassword && <span className="form-error">{errors.confirmPassword}</span>}
            </div>

            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? (
                <>
                  در حال تغییر رمز عبور...
                  <span className="loading-spinner"></span>
                </>
              ) : (
                'تغییر رمز عبور'
              )}
            </button>
          </form>
        )}

        <div className="auth-footer">
          <a href="/login" className="auth-link">بازگشت به صفحه ورود</a>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
