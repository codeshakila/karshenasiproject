// src/components/Common/ErrorBoundary.jsx
import React from "react";
import "./ErrorBoundary.css";

// این کامپوننت خطاهای رندر (crash) رو توی درخت فرزندانش می‌گیره تا
// به‌جای صفحه‌ی سفید خالی، یه پیام قابل‌فهم به کاربر نشون بده.
// توجه: ErrorBoundary خطاهای async/fetch رو نمی‌گیره (اونا با try/catch خود صفحات مدیریت میشن)
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    // در آینده می‌شه اینجا خطا رو به یه سرویس مانیتورینگ (Sentry و ...) هم فرستاد
    console.error("Render error caught by ErrorBoundary:", error, errorInfo);
  }

  handleReload = () => {
    window.location.reload();
  };

  handleGoHome = () => {
    this.setState({ hasError: false, error: null });
    window.location.href = "/landing";
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary-container">
          <div className="error-boundary-box">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="error-boundary-icon"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
              />
            </svg>
            <h2>مشکلی پیش آمد</h2>
            <p>
              متأسفانه در نمایش این صفحه خطایی رخ داد. می‌تونید صفحه رو دوباره
              بارگذاری کنید یا به صفحه‌ی اصلی برگردید.
            </p>
            <div className="error-boundary-actions">
              <button onClick={this.handleReload} className="error-boundary-btn primary">
                تلاش مجدد
              </button>
              <button onClick={this.handleGoHome} className="error-boundary-btn secondary">
                بازگشت به صفحه اصلی
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;