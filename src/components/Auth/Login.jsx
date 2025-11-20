import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../../services/authService';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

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

    if (!formData.username.trim()) {
      newErrors.username = 'نام کاربری الزامی است';
    }

    if (!formData.password) {
      newErrors.password = 'رمز عبور الزامی است';
    } else if (formData.password.length < 6) {
      newErrors.password = 'رمز عبور باید حداقل ۶ کاراکتر باشد';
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

    try {
      const response = await authService.login(formData);
      
      localStorage.setItem('access_token', response.access);
      localStorage.setItem('refresh_token', response.refresh);
      localStorage.setItem('user_id', response.user_id);

      navigate('/home');
    } catch (error) {
      setErrorMessage(error.message || 'خطا در ورود. لطفا دوباره تلاش کنید.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <div className="auth-header">
          <div className="logo">کجا برم؟</div>
          <h2 className="auth-title">خوش آمدید</h2>
          <p className="auth-subtitle">برای ادامه وارد حساب کاربری خود شوید</p>
        </div>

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
              placeholder="نام کاربری خود را وارد کنید"
              value={formData.username}
              onChange={handleChange}
              disabled={loading}
            />
            {errors.username && <span className="form-error">{errors.username}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="password" className="form-label">رمز عبور</label>
            <input
              type="password"
              id="password"
              name="password"
              className="form-input"
              placeholder="رمز عبور خود را وارد کنید"
              value={formData.password}
              onChange={handleChange}
              disabled={loading}
            />
            {errors.password && <span className="form-error">{errors.password}</span>}
          </div>

          <div style={{ textAlign: 'left', marginBottom: '20px' }}>
            <a href="/forgot-password" className="auth-link" style={{ fontSize: '13px' }}>
              رمز عبور خود را فراموش کرده‌اید؟
            </a>
          </div>

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? (
              <>
                در حال ورود...
                <span className="loading-spinner"></span>
              </>
            ) : (
              'ورود'
            )}
          </button>
        </form>

        <div className="auth-footer">
          حساب کاربری ندارید؟{' '}
          <a href="/signup" className="auth-link">ثبت نام کنید</a>
        </div>
      </div>
    </div>
  );
};

export default Login;
