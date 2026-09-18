// src/components/Auth/ResetPassword.jsx

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../../services/authService';
import { getFriendlyErrorMessage } from '../../services/apiClient';

const ResetPassword = () => {
  const navigate = useNavigate();
  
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

  // بررسی لاگین بودن کاربر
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

  const validateStep1 = () => {
    const newErrors = {};

    if (!formData.username.trim()) {
      newErrors.username = 'نام کاربری الزامی است';
    }
    if (!formData.oldPassword) {
      newErrors.oldPassword = 'رمز عبور فعلی الزامی است';
    }

    return newErrors;
  };

  const validateStep2 = () => {
    const newErrors = {};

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

    return newErrors;
  };

  const handleVerify = async (e) => {
    e.preventDefault();

    const newErrors = validateStep1();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setVerifying(true);
    setErrorMessage('');
    setSuccessMessage('');

    console.log('🔐 در حال بررسی رمز قدیمی...');

    try {
      await authService.verifyOldPassword(formData.username, formData.oldPassword);
      
      console.log('✅ رمز قدیمی صحیح است');
      setVerified(true);
      setSuccessMessage('احراز هویت موفق! اکنون رمز عبور جدید را وارد کنید.');
    } catch (error) {
      console.error('❌ خطا در احراز هویت:', error);
      setErrorMessage(
        getFriendlyErrorMessage(error, 'نام کاربری یا رمز عبور اشتباه است')
      );
    } finally {
      setVerifying(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = validateStep2();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    setErrorMessage('');
    setSuccessMessage('');

    console.log('🔄 در حال تغییر رمز عبور...');

    try {
      await authService.changePassword(formData.username, formData.newPassword);
      
      console.log('✅ رمز عبور با موفقیت تغییر یافت');
      setSuccessMessage('رمز عبور با موفقیت تغییر یافت! در حال انتقال به صفحه ورود...');

      setTimeout(() => {
        // خروج از حساب و هدایت به صفحه لاگین
        localStorage.clear();
        navigate('/login');
      }, 2000);
    } catch (error) {
      console.error('❌ خطا در تغییر رمز:', error);
      setErrorMessage(
        getFriendlyErrorMessage(error, 'تغییر رمز عبور انجام نشد. رمز جدید و وضعیت احراز هویت را بررسی کنید.')
      );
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
            {!verified 
              ? 'ابتدا هویت خود را با وارد کردن رمز فعلی تایید کنید'
              : 'رمز عبور جدید خود را وارد کنید'
            }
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

            <button type="submit" className="btn btn-primary loading-button" disabled={verifying}>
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

            <button type="submit" className="btn btn-primary loading-button" disabled={loading}>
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
          <a href="/home" className="auth-link">بازگشت به صفحه اصلی</a>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
