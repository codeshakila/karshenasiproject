// src/pages/NotFound.jsx
import React from "react";
import { Link } from "react-router-dom";
import authService from "../services/authService";
import "../styles/notfound.css";

const NotFound = () => {
  const homePath = authService.isAuthenticated() ? "/home" : "/landing";

  return (
    <div className="notfound-container">
      <div className="notfound-box">
        <h1 className="notfound-code">۴۰۴</h1>
        <h2>صفحه‌ی مورد نظر پیدا نشد</h2>
        <p>آدرسی که وارد کردید وجود نداره یا جابه‌جا شده.</p>
        <Link to={homePath} className="notfound-btn">
          بازگشت به صفحه اصلی
        </Link>
      </div>
    </div>
  );
};

export default NotFound;