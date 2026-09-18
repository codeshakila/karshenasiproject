// src/components/Auth/Login.jsx
import React, { useState, useEffect } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import authService, { toUiUserType } from "../../services/authService";
import { getFriendlyErrorMessage } from "../../services/apiClient";
import AccountTypeSelect from "../Common/AccountTypeSelect";
import "../../styles/login.css";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const userType = searchParams.get("type");
  const selectedUserType = toUiUserType(userType);
  const authMessage = location.state?.authMessage;

  const [formData, setFormData] = useState({
    username: "",
    password: "",
    user_type: selectedUserType,
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);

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

  const validate = () => {
    const newErrors = {};

    if (!formData.username.trim()) {
      newErrors.username = "نام کاربری الزامی است";
    }

    if (!formData.password) {
      newErrors.password = "رمز عبور الزامی است";
    } else if (formData.password.length < 6) {
      newErrors.password = "رمز عبور باید حداقل ۶ کاراکتر باشد";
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

    try {
      const response = await authService.login({
        username: formData.username,
        password: formData.password,
        user_type: formData.user_type,
      });

      const uiUserType = toUiUserType(response.user_type || formData.user_type);

      localStorage.setItem("access_token", response.access);
      localStorage.setItem("refresh_token", response.refresh);
      localStorage.setItem("user_id", response.user_id);
      localStorage.setItem("user_type", uiUserType);

      const nextPath = searchParams.get("next");
      if (nextPath && nextPath.startsWith("/")) {
        navigate(nextPath, { replace: true });
      } else if (uiUserType === "serviceuser") {
        navigate("/home");
      } else if (uiUserType === "serviceprovider") {
        navigate("/home1");
      } else {
        navigate("/home");
      }
    } catch (error) {
      setErrorMessage(
        getFriendlyErrorMessage(
          error,
          "ورود انجام نشد. نام کاربری و رمز عبور را بررسی کنید"
        )
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <div className="auth-header">
          <h2 className="auth-title">خوش آمدید</h2>
        </div>

        {errorMessage && (
          <div className="alert alert-error">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2.5}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
              />
            </svg>
            {errorMessage}
          </div>
        )}

        {authMessage && !errorMessage && (
          <div className="alert alert-info" role="status">
            {authMessage}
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
              className="form-input"
              placeholder="نام کاربری خود را وارد کنید"
              value={formData.username}
              onChange={handleChange}
              disabled={loading}
            />
            {errors.username && (
              <span className="form-error">{errors.username}</span>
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
                className="form-input form-input-ltr password-input"
                placeholder="رمز عبور خود را وارد کنید"
                value={formData.password}
                onChange={handleChange}
                disabled={loading}
                dir="ltr"
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
                disabled={loading}
              >
                {showPassword ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88"
                    />
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                )}
              </button>
            </div>
            {errors.password && (
              <span className="form-error">{errors.password}</span>
            )}
          </div>

          <div style={{ textAlign: "left", marginBottom: "20px" }}>
            <a
              href="/forgot-password"
              className="auth-link"
              style={{ fontSize: "13px" }}
            >
              رمز عبور خود را فراموش کرده‌اید؟
            </a>
          </div>

          <button type="submit" className="btn-submit loading-button" disabled={loading}>
            {loading ? (
              <>
                در حال ورود...
                <span className="loading-spinner"></span>
              </>
            ) : (
              "ورود"
            )}
          </button>
        </form>

        <div className="auth-footer">
          حساب کاربری ندارید؟{" "}
          <a href={`/signup?type=${formData.user_type}`} className="auth-link">
            ثبت نام کنید
          </a>
        </div>
      </div>
    </div>
  );
};

export default Login;
