import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Layout/Header1";
import Footer from "../components/Layout/Footer";
import locationService from "../services/locationService";
import "../styles/locationForm.css";

const CreateLocation = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    const checkProviderAccess = async () => {
      try {
        await locationService.validateUser();
        setLoading(true);

        const user_type = localStorage.getItem("user_type");
        if (user_type === "serviceuser") {
          setErrorMessage("شما دسترسی به این بخش ندارید");
          navigate("/home");
          return;
        } else if (user_type !== "serviceprovider") {
          navigate("/landing");
        }
      } catch (error) {
        setErrorMessage(error.message || "شما دسترسی به این بخش ندارید");
        navigate("/landing");
      } finally {
        setLoading(false);
      }
    };

    checkProviderAccess();
  }, [navigate]);

  // useEffect(() => {
  //   window.scrollTo(0, 0);
  // }, []);

  useEffect(() => {
    // اسکرول به بالای صفحه با انیمیشن
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const [formData, setFormData] = useState({
    name: "",
    category: "restaurant",
    address: "",
    phone_number: "",
    start_time: "",
    end_time: "",
    capacity: "",
    location_link: "",
    description: "",
    verified: false,
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
    setErrorMessage("");
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "نام مکان الزامی است";
    }

    if (!formData.category) {
      newErrors.category = "عنوان مکان الزامی است";
    }

    if (!formData.address.trim()) {
      newErrors.address = "آدرس الزامی است";
    }

    if (!formData.phone_number.trim()) {
      newErrors.phone_number = "شماره تماس الزامی است";
    } else if (!/^[\d\s\-+()]+$/.test(formData.phone_number)) {
      newErrors.phone_number = "شماره تماس معتبر نیست";
    }

    if (!formData.start_time.trim()) {
      newErrors.start_time = "ساعت شروع الزامی است";
    }

    if (!formData.end_time.trim()) {
      newErrors.end_time = "ساعت پایان الزامی است";
    }

    if (formData.location_link && !isValidUrl(formData.location_link)) {
      newErrors.location_link = "لینک مکان معتبر نیست";
    }

    if (formData.capacity && isNaN(formData.capacity)) {
      newErrors.capacity = "ظرفیت باید عدد باشد";
    }

    return newErrors;
  };

  const isValidUrl = (string) => {
    try {
      new URL(string);
      return true;
    } catch (_) {
      return false;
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
    setErrorMessage("");
    setSuccessMessage("");

    try {
      const dataToSend = {
        name: formData.name,
        category: formData.category,
        address: formData.address,
        phone_number: formData.phone_number,
        service_hours: `${formData.start_time} - ${formData.end_time}`,
        capacity: formData.capacity ? parseInt(formData.capacity) : null,
        location_link: formData.location_link || null,
        description: formData.description || null,
        verified: formData.verified,
      };

      await locationService.createLocation(dataToSend);
      setSuccessMessage("مکان با موفقیت ایجاد شد!");

      setTimeout(() => {
        navigate("/my-locations");
      }, 2000);
    } catch (error) {
      setErrorMessage(error.message || "خطا در ایجاد مکان");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigate(-1);
  };

  return (
    <div className="page-container">
      <Header />

      <div className="form-page-wrapper">
        <div className="form-container">
          <div className="form-header">
            <div className="form-header-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                <circle cx="12" cy="9" r="2.5" />
              </svg>
            </div>
            <h1>ایجاد مکان جدید</h1>
            <p>اطلاعات مکان را با دقت وارد کنید</p>
          </div>

          {successMessage && (
            <div className="alert alert-success">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
              {successMessage}
            </div>
          )}

          {errorMessage && (
            <div className="alert alert-error">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              {errorMessage}
            </div>
          )}

          <form onSubmit={handleSubmit} className="location-form">
            <div className="form-section">
              <h3 className="section-title">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                  <line x1="9" y1="3" x2="9" y2="21" />
                </svg>
                اطلاعات اصلی
              </h3>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">
                    نام مکان
                    <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="نام مکان را وارد کنید"
                    disabled={loading}
                    className={errors.name ? "error" : ""}
                  />
                  {errors.name && (
                    <span className="error-text">{errors.name}</span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="category">
                    دسته‌بندی
                    <span className="required">*</span>
                  </label>
                  <select
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    disabled={loading}
                    className={errors.category ? "error" : ""}
                  >
                    <option value="restaurant">رستوران</option>
                    <option value="cafe">کافی‌شاپ</option>
                    <option value="park">پارک</option>
                    <option value="water_park">پارک آبی</option>
                    <option value="museum">موزه</option>
                    <option value="cinema">سینما</option>
                    <option value="shopping_center">مرکز خرید</option>
                  </select>
                  {errors.category && (
                    <span className="error-text">{errors.category}</span>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="address">
                  آدرس
                  <span className="required">*</span>
                </label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="آدرس کامل مکان"
                  disabled={loading}
                  className={errors.address ? "error" : ""}
                />
                {errors.address && (
                  <span className="error-text">{errors.address}</span>
                )}
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone_number">
                    شماره تماس
                    <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    id="phone_number"
                    name="phone_number"
                    value={formData.phone_number}
                    onChange={handleChange}
                    placeholder="09123456789"
                    disabled={loading}
                    className={errors.phone_number ? "error" : ""}
                  />
                  {errors.phone_number && (
                    <span className="error-text">{errors.phone_number}</span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="capacity">ظرفیت</label>
                  <input
                    type="number"
                    id="capacity"
                    name="capacity"
                    value={formData.capacity}
                    onChange={handleChange}
                    placeholder="تعداد نفر"
                    disabled={loading}
                    className={errors.capacity ? "error" : ""}
                  />
                  {errors.capacity && (
                    <span className="error-text">{errors.capacity}</span>
                  )}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="start_time">
                    ساعت شروع
                    <span className="required">*</span>
                  </label>
                  <input
                    type="time"
                    id="start_time"
                    name="start_time"
                    value={formData.start_time}
                    onChange={handleChange}
                    disabled={loading}
                    className={errors.start_time ? "error" : ""}
                  />
                  {errors.start_time && (
                    <span className="error-text">{errors.start_time}</span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="end_time">
                    ساعت پایان
                    <span className="required">*</span>
                  </label>
                  <input
                    type="time"
                    id="end_time"
                    name="end_time"
                    value={formData.end_time}
                    onChange={handleChange}
                    disabled={loading}
                    className={errors.end_time ? "error" : ""}
                  />
                  {errors.end_time && (
                    <span className="error-text">{errors.end_time}</span>
                  )}
                </div>
              </div>
            </div>

            <div className="form-section">
              <h3 className="section-title">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                  <polyline points="10 9 9 9 8 9" />
                </svg>
                اطلاعات تکمیلی
              </h3>

              <div className="form-group">
                <label htmlFor="location_link">لینک مکان</label>
                <input
                  type="url"
                  id="location_link"
                  name="location_link"
                  value={formData.location_link}
                  onChange={handleChange}
                  placeholder="https://example.com"
                  disabled={loading}
                  className={errors.location_link ? "error" : ""}
                />
                <small className="help-text">
                  لینک وب‌سایت یا صفحه مکان در نقشه
                </small>
                {errors.location_link && (
                  <span className="error-text">{errors.location_link}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="description">توضیحات</label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="توضیحات کامل درباره مکان، امکانات و ویژگی‌ها..."
                  rows="5"
                  disabled={loading}
                />
              </div>

              <div className="form-group checkbox-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    name="verified"
                    checked={formData.verified}
                    onChange={handleChange}
                    disabled={loading}
                  />
                  <span className="checkbox-custom"></span>
                  <span className="checkbox-text">مکان تایید شده است</span>
                </label>
              </div>
            </div>

            <div className="form-actions">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleCancel}
                disabled={loading}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
                انصراف
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="loading-spinner"></span>
                    در حال ایجاد...
                  </>
                ) : (
                  <>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    ایجاد مکان
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default CreateLocation;
