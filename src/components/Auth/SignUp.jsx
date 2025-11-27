// src/components/Auth/SignUp.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import authService from '../../services/authService';

const SignUp = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const userType = searchParams.get('type'); // دریافت نوع کاربر از URL

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    user_type: userType || 'customer' // مقدار پیش‌فرض customer
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    if (userType) {
      setFormData(prev => ({ ...prev, user_type: userType }));
    }
  }, [userType]);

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

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const validate = () => {
    const newErrors = {};
    console.log(userType);

    if (!formData.username.trim()) {
      newErrors.username = 'نام کاربری الزامی است';
    } else if (formData.username.length < 3) {
      newErrors.username = 'نام کاربری باید حداقل ۳ کاراکتر باشد';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'ایمیل الزامی است';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'ایمیل معتبر نیست';
    }

    if (!formData.password) {
      newErrors.password = 'رمز عبور الزامی است';
    } else if (formData.password.length < 6) {
      newErrors.password = 'رمز عبور باید حداقل ۶ کاراکتر باشد';
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'تکرار رمز عبور الزامی است';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'رمز عبور و تکرار آن یکسان نیستند';
    }

    return newErrors;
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
    setSuccessMessage('');

    try {
      // ارسال اطلاعات همراه با user_type به بک‌اند
      const response = await authService.register({
        username: formData.username,
        email: formData.email,
        password: formData.password,
        user_type: formData.user_type
      });

      setSuccessMessage('ثبت نام با موفقیت انجام شد! لطفا ایمیل خود را بررسی کنید.');

      setTimeout(() => {
        navigate(`/login?type=${formData.user_type}`);
      }, 3000);
    } catch (error) {
      setErrorMessage(error.message || 'خطا در ثبت نام. لطفا دوباره تلاش کنید.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <div className="auth-header">
          <div className="logo">کجا برم؟</div>
          <h2 className="auth-title">ثبت نام</h2>
          <p className="auth-subtitle">
            ثبت‌نام به عنوان {formData.user_type === 'provider' ? 'ارائه‌دهنده خدمات' : 'کاربر'}
          </p>
        </div>

        {successMessage && (
          <div className="success-message">{successMessage}</div>
        )}

        {errorMessage && (
          <div className="error-message">{errorMessage}</div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="username" className="form-label">نام کاربری</label>
            <input
              type="text"
              id="username"
              name="username"
              className="form-input"
              placeholder="نام کاربری دلخواه خود را وارد کنید"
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
            />
            {errors.email && <span className="form-error">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="password" className="form-label">رمز عبور</label>
            <input
              type="password"
              id="password"
              name="password"
              className="form-input"
              placeholder="رمز عبور قوی انتخاب کنید"
              value={formData.password}
              onChange={handleChange}
              disabled={loading}
            />
            {errors.password && <span className="form-error">{errors.password}</span>}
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

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? (
              <>
                در حال ثبت نام...
                <span className="loading-spinner"></span>
              </>
            ) : (
              'ثبت نام'
            )}
          </button>
        </form>

        <div className="auth-footer">
          قبلا ثبت نام کرده‌اید؟{' '}
          <a href={`/login?type=${formData.user_type}`} className="auth-link">وارد شوید</a>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
