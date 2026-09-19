import React, { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import authService, { toUiUserType } from "../../services/authService";
import { getFriendlyErrorMessage } from "../../services/apiClient";
import AccountTypeSelect from "../Common/AccountTypeSelect";
import "../../styles/signup.css";

const SignUp = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const userType = searchParams.get("type");
  const selectedUserType = toUiUserType(userType);

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    phone_number: "",
    password: "",
    confirmPassword: "",
    user_type: selectedUserType,
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  useEffect(() => {
    setFormData((prev) => ({ ...prev, user_type: selectedUserType }));
  }, [selectedUserType]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
    setErrorMessage("");
  };

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.username.trim()) {
      newErrors.username = "نام کاربری الزامی است";
    } else if (formData.username.length < 3) {
      newErrors.username = "نام کاربری باید حداقل ۳ کاراکتر باشد";
    }

    if (!formData.email.trim()) {
      newErrors.email = "ایمیل الزامی است";
    } else if (!validateEmail(formData.email)) {
      newErrors.email = "ایمیل معتبر نیست";
    }

    if (!formData.phone_number.trim()) {
      newErrors.phone_number = "شماره تماس الزامی است";
    } else if (!/^\+?[0-9\s()-]{7,20}$/.test(formData.phone_number.trim())) {
      newErrors.phone_number = "شماره تماس معتبر نیست";
    }

    if (!formData.password) {
      newErrors.password = "رمز عبور الزامی است";
    } else if (formData.password.length < 6) {
      newErrors.password = "رمز عبور باید حداقل ۶ کاراکتر باشد";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "تکرار رمز عبور الزامی است";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "رمز عبور و تکرار آن یکسان نیستند";
    }

    if (!agreedToTerms) {
      newErrors.terms = "لطفا شرایط و قوانین را بپذیرید";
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
    setErrorMessage("");
    setSuccessMessage("");

    try {
      await authService.register({
        username: formData.username,
        email: formData.email,
        phone_number: formData.phone_number,
        password: formData.password,
        user_type: formData.user_type,
      });

      setSuccessMessage("ثبت نام با موفقیت انجام شد! در حال انتقال...");

      setTimeout(() => {
        navigate(`/login?type=${formData.user_type}`);
      }, 2000);
    } catch (error) {
      setErrorMessage(
        getFriendlyErrorMessage(
          error,
          "ثبت‌نام انجام نشد. اطلاعات واردشده را بررسی کنید"
        )
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        {/* <div className="auth-header">
          <h2 className="auth-title">ثبت نام</h2>

          <div className="auth-brand" onClick={() => navigate("/")}>
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
            </svg>
            <span>کجا برم؟</span>
          </div>
        </div> */}
        <div className="auth-header">
          <h2 className="auth-title">ثبت نام</h2>
        </div>

        {successMessage && (
          <div className="alert alert-success">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <polyline
                points="20 6 9 17 4 12"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {successMessage}
          </div>
        )}

        {errorMessage && (
          <div className="alert alert-error">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <circle cx="12" cy="12" r="10" strokeWidth="2" />
              <line
                x1="15"
                y1="9"
                x2="9"
                y2="15"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <line
                x1="9"
                y1="9"
                x2="15"
                y2="15"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            {errorMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="user_type" className="form-label">
              نوع حساب
            </label>
            <AccountTypeSelect
              id="user_type"
              name="user_type"
              value={formData.user_type}
              onChange={handleChange}
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="username" className="form-label">
              نام کاربری
            </label>
            <input
              type="text"
              id="username"
              name="username"
              className={`form-input username-input ${errors.username ? "input-error" : ""}`}
              placeholder="نام کاربری خود را وارد کنید"
              value={formData.username}
              onChange={handleChange}
              disabled={loading}
              autoComplete="username"
            />
            {errors.username && (
              <span className="form-error">{errors.username}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="email" className="form-label">
              ایمیل
            </label>
            <input
              type="email"
              id="email"
              name="email"
              className={`form-input form-input-ltr ${errors.email ? "input-error" : ""}`}
              placeholder="example@email.com"
              value={formData.email}
              onChange={handleChange}
              disabled={loading}
              autoComplete="email"
              dir="ltr"
            />
            {errors.email && <span className="form-error">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="phone_number" className="form-label">
              شماره تماس
            </label>
            <input
              type="tel"
              id="phone_number"
              name="phone_number"
              className={`form-input form-input-ltr ${errors.phone_number ? "input-error" : ""}`}
              placeholder="+989121234567"
              value={formData.phone_number}
              onChange={handleChange}
              disabled={loading}
              autoComplete="tel"
              dir="ltr"
            />
            {errors.phone_number && (
              <span className="form-error">{errors.phone_number}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="password" className="form-label">
              رمز عبور
            </label>
            <div className="input-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                className={`form-input form-input-ltr password-input ${errors.password ? "input-error" : ""}`}
                placeholder="رمز عبور قوی انتخاب کنید"
                value={formData.password}
                onChange={handleChange}
                disabled={loading}
                autoComplete="new-password"
                dir="ltr"
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
                tabIndex="-1"
              >
                {showPassword ? (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path
                      d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <line
                      x1="1"
                      y1="1"
                      x2="23"
                      y2="23"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path
                      d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle
                      cx="12"
                      cy="12"
                      r="3"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </button>
            </div>
            {errors.password && (
              <span className="form-error">{errors.password}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword" className="form-label">
              تکرار رمز عبور
            </label>
            <div className="input-wrapper">
              <input
                type={showConfirmPassword ? "text" : "password"}
                id="confirmPassword"
                name="confirmPassword"
                className={`form-input form-input-ltr password-input ${
                  errors.confirmPassword ? "input-error" : ""
                }`}
                placeholder="رمز عبور را دوباره وارد کنید"
                value={formData.confirmPassword}
                onChange={handleChange}
                disabled={loading}
                autoComplete="new-password"
                dir="ltr"
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                tabIndex="-1"
              >
                {showConfirmPassword ? (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path
                      d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <line
                      x1="1"
                      y1="1"
                      x2="23"
                      y2="23"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path
                      d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle
                      cx="12"
                      cy="12"
                      r="3"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </button>
            </div>
            {errors.confirmPassword && (
              <span className="form-error">{errors.confirmPassword}</span>
            )}
          </div>

          <div className="terms-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={agreedToTerms}
                onChange={(e) => {
                  setAgreedToTerms(e.target.checked);
                  if (errors.terms) {
                    setErrors((prev) => ({ ...prev, terms: "" }));
                  }
                }}
                disabled={loading}
              />
              <span className="checkbox-custom"></span>
              <span className="checkbox-text">
                با{" "}
                <a href="/terms" target="_blank" className="terms-link">
                  شرایط و قوانین
                </a>{" "}
                موافقم
              </span>
            </label>
            {errors.terms && (
              <span className="form-error terms-error">{errors.terms}</span>
            )}
            {!agreedToTerms && !errors.terms && (
              <span className="terms-hint">
                برای ادامه، ابتدا شرایط و قوانین را تأیید کنید.
              </span>
            )}
          </div>

          <button
            type="submit"
            className="btn-submit loading-button"
            disabled={loading || !agreedToTerms}
            aria-disabled={loading || !agreedToTerms}
          >
            {loading ? (
              <>
                <span className="loading-spinner"></span>
                در حال انجام...
              </>
            ) : (
              "ثبت نام"
            )}
          </button>
        </form>

        <div className="auth-footer">
          حساب کاربری دارید؟
          <a
            href={`/login?type=${formData.user_type}`}
            className="auth-link"
          >
            ورود
          </a>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
