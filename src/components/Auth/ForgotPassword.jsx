// src/components/Auth/ForgotPassword.jsx

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../../services/authService';
import { getFriendlyErrorMessage } from '../../services/apiClient';

const ForgotPassword = () => {
  const navigate = useNavigate();
  
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    code: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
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

  const validateStep1 = () => {
    const newErrors = {};
    if (!formData.username.trim()) {
      newErrors.username = 'نام کاربری الزامی است';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'ایمیل الزامی است';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'ایمیل واردشده معتبر نیست';
    }
    return newErrors;
  };

  const validateStep2 = () => {
    const newErrors = {};

    if (!formData.code.trim()) {
      newErrors.code = 'کد بازیابی الزامی است';
    } else if (formData.code.length !== 6) {
      newErrors.code = 'کد باید ۶ رقم باشد';
    }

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

  const handleSendCode = async (e) => {
    e.preventDefault();

    const newErrors = validateStep1();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    setErrorMessage('');
    setSuccessMessage('');

    console.log('🚀 ارسال درخواست بازیابی رمز');

    try {
      const response = await authService.sendForgotPasswordCode(
        formData.username,
        formData.email
      );
      
      console.log('✅ Response از بک‌اند:', response);
      
      setSuccessMessage(response.message || 'کد بازیابی ارسال شد!');
      
      setTimeout(() => {
        setStep(2);
        setSuccessMessage('');
      }, 2000);

    } catch (error) {
      console.error('❌ خطا:', error);
      setErrorMessage(
        getFriendlyErrorMessage(error, 'ارسال کد بازیابی انجام نشد. نام کاربری و اتصال ایمیل/سرور را بررسی کنید.')
      );
    } finally {
      setLoading(false);
      console.log('⏹️ loading به false تغییر کرد');
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();

    const newErrors = validateStep2();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    setErrorMessage('');
    setSuccessMessage('');

    console.log('🔄 تلاش برای تغییر رمز...');

    try {
      await authService.resetPasswordWithCode(
        formData.username,
        formData.code,
        formData.newPassword
      );

      console.log('✅ رمز با موفقیت تغییر کرد');
      setSuccessMessage('رمز عبور با موفقیت تغییر یافت!');

      setTimeout(() => {
        navigate('/login');
      }, 2000);

    } catch (error) {
      console.error('❌ خطا در تغییر رمز:', error);
      setErrorMessage(
        getFriendlyErrorMessage(error, 'تغییر رمز عبور انجام نشد. کد بازیابی و شرایط رمز عبور را بررسی کنید.')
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
          <h2 className="auth-title">بازیابی رمز عبور</h2>
          <p className="auth-subtitle">
            {step === 1 
              ? 'نام کاربری و ایمیل ثبت‌شده را وارد کنید تا کد بازیابی ارسال شود'
              : 'کد بازیابی و رمز عبور جدید را وارد کنید'
            }
          </p>
        </div>

        {successMessage && (
          <div className="success-message">{successMessage}</div>
        )}

        {errorMessage && (
          <div className="error-message">{errorMessage}</div>
        )}

        {step === 1 && (
          <form onSubmit={handleSendCode}>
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
                disabled={loading}
              />
              {errors.username && <span className="form-error">{errors.username}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="email" className="form-label">ایمیل</label>
              <input
                type="email"
                id="email"
                name="email"
                className="form-input"
                placeholder="example@email.com"
                value={formData.email}
                onChange={handleChange}
                disabled={loading}
                autoComplete="email"
                dir="ltr"
              />
              {errors.email && <span className="form-error">{errors.email}</span>}
            </div>

            <button type="submit" className="btn btn-primary loading-button" disabled={loading}>
              {loading ? (
                <>
                  در حال ارسال...
                  <span className="loading-spinner"></span>
                </>
              ) : (
                'ارسال کد بازیابی'
              )}
            </button>
          </form>
        )}

        {step === 2 && (
          <form onSubmit={handleResetPassword}>
            <div className="form-group">
              <label htmlFor="code" className="form-label">کد بازیابی (۶ رقمی)</label>
              <input
                type="text"
                id="code"
                name="code"
                className="form-input"
                placeholder="کد ارسال شده را وارد کنید"
                value={formData.code}
                onChange={handleChange}
                disabled={loading}
                maxLength="6"
              />
              {errors.code && <span className="form-error">{errors.code}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="newPassword" className="form-label">رمز عبور جدید</label>
              <input
                type="password"
                id="newPassword"
                name="newPassword"
                className="form-input"
                placeholder="رمز عبور جدید را وارد کنید"
                value={formData.newPassword}
                onChange={handleChange}
                disabled={loading}
              />
              {errors.newPassword && <span className="form-error">{errors.newPassword}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword" className="form-label">تکرار رمز عبور</label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                className="form-input"
                placeholder="رمز عبور را دوباره وارد کنید"
                value={formData.confirmPassword}
                onChange={handleChange}
                disabled={loading}
              />
              {errors.confirmPassword && <span className="form-error">{errors.confirmPassword}</span>}
            </div>

            <button type="submit" className="btn btn-primary loading-button" disabled={loading}>
              {loading ? (
                <>
                  در حال تغییر رمز...
                  <span className="loading-spinner"></span>
                </>
              ) : (
                'تغییر رمز عبور'
              )}
            </button>

            <div style={{ textAlign: 'center', marginTop: '15px' }}>
              <button 
                type="button"
                onClick={() => setStep(1)}
                className="auth-link"
                style={{ background: 'none', border: 'none', cursor: 'pointer' }}
              >
                ← بازگشت به مرحله قبل
              </button>
            </div>
          </form>
        )}

        <div className="auth-footer">
          <a href="/login" className="auth-link">بازگشت به صفحه ورود</a>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
