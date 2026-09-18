import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Header from "../components/Layout/Header";
import Footer from "../components/Layout/Footer";
import locationService from "../services/locationService";
import { getFriendlyErrorMessage } from "../services/apiClient";
import "../styles/locationForm.css";

const EditLocation = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "restaurant",
    address: "",
    phone_number: "",
    service_hours: "",
    average_cost: "",
    capacity: "",
    satisfaction_rate: "",
    coordinates: "",
    features: "",
    status: "open",
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  /* Front-end access is intentionally unrestricted.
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
          navigate("/home");
        }
      } catch (error) {
        setErrorMessage(error.message || "شما دسترسی به این بخش ندارید");
        navigate("/home");
      } finally {
        setLoading(false);
      }
    };

    checkProviderAccess();
  }, [navigate]); */

  useEffect(() => {
    fetchLocationData();
  }, [id]);

  const fetchLocationData = async () => {
    try {
      setLoading(true);
      const data = await locationService.getLocationDetails(id);
      setFormData({
        name: data.name || "",
        description: data.description || "",
        category: data.category || "restaurant",
        address: data.address || "",
        phone_number: data.phone_number || "",
        service_hours: data.service_hours || "",
        average_cost: data.average_cost || "",
        capacity: data.capacity || "",
        satisfaction_rate: data.satisfaction_rate || "",
        coordinates: data.coordinates || "",
        features: data.features || "",
        status: data.status || "open",
      });
    } catch (err) {
      setError(getFriendlyErrorMessage(err, "بارگذاری اطلاعات مکان انجام نشد. اتصال به سرور و شناسه مکان را بررسی کنید."));
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "نام مکان الزامی است";
    }

    if (!formData.category) {
      newErrors.category = "دسته‌بندی الزامی است";
    }

    if (!formData.address.trim()) {
      newErrors.address = "آدرس الزامی است";
    }

    if (formData.phone_number && !/^09\d{9}$/.test(formData.phone_number)) {
      newErrors.phone_number = "شماره تلفن نامعتبر است";
    }

    if (formData.average_cost && isNaN(formData.average_cost)) {
      newErrors.average_cost = "هزینه باید عدد باشد";
    }

    if (formData.capacity && isNaN(formData.capacity)) {
      newErrors.capacity = "ظرفیت باید عدد باشد";
    }

    if (formData.satisfaction_rate) {
      const rate = parseFloat(formData.satisfaction_rate);
      if (isNaN(rate) || rate < 0 || rate > 100) {
        newErrors.satisfaction_rate = "نرخ رضایت باید بین 0 تا 100 باشد";
      }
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

    setSubmitting(true);
    setError("");
    setSuccessMessage("");

    try {
      const submitData = {
        ...formData,
        average_cost: formData.average_cost
          ? parseFloat(formData.average_cost)
          : null,
        capacity: formData.capacity ? parseInt(formData.capacity) : null,
        satisfaction_rate: formData.satisfaction_rate
          ? parseFloat(formData.satisfaction_rate)
          : null,
      };

      await locationService.updateLocation(id, submitData);
      setSuccessMessage("مکان با موفقیت به‌روزرسانی شد!");

      setTimeout(() => {
        navigate("/my-locations");
      }, 2000);
    } catch (err) {
      setError(getFriendlyErrorMessage(err, "به‌روزرسانی مکان انجام نشد. اطلاعات فرم و مالکیت مکان را بررسی کنید."));
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="page-container location-form-page">
        <Header />
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>در حال بارگذاری...</p>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="page-container location-form-page">
      <Header />

      <div className="form-page-wrapper">
        <div className="form-container">
          <div className="form-header">
            <div className="form-header-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
              </svg>
            </div>
            <h1>ویرایش مکان</h1>
            <p>اطلاعات مکان خود را به‌روزرسانی کنید</p>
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

          {error && (
            <div className="alert alert-error">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              {error}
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
                    placeholder="مثال: رستوران سنتی شاندیز"
                    value={formData.name}
                    onChange={handleChange}
                    disabled={submitting}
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
                    disabled={submitting}
                    className={errors.category ? "error" : ""}
                  >
                    <option value="restaurant">رستوران</option>
                    <option value="cafe">کافه</option>
                    <option value="park">پارک</option>
                    <option value="museum">موزه</option>
                    <option value="shopping">مرکز خرید</option>
                    <option value="cinema">سینما</option>
                    <option value="sport">ورزشی</option>
                    <option value="nature">طبیعت</option>
                  </select>
                  {errors.category && (
                    <span className="error-text">{errors.category}</span>
                  )}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="status">وضعیت</label>
                  <select
                    id="status"
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    disabled={submitting}
                  >
                    <option value="open">باز</option>
                    <option value="closed">بسته</option>
                    <option value="busy">شلوغ</option>
                    <option value="maintenance">در حال تعمیر</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="phone_number">شماره تماس</label>
                  <input
                    type="tel"
                    id="phone_number"
                    name="phone_number"
                    placeholder="09123456789"
                    value={formData.phone_number}
                    onChange={handleChange}
                    disabled={submitting}
                    className={errors.phone_number ? "error" : ""}
                  />
                  {errors.phone_number && (
                    <span className="error-text">{errors.phone_number}</span>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="description">توضیحات</label>
                <textarea
                  id="description"
                  name="description"
                  rows="4"
                  placeholder="توضیحات کامل درباره مکان، امکانات و ویژگی‌ها..."
                  value={formData.description}
                  onChange={handleChange}
                  disabled={submitting}
                />
              </div>
            </div>

            <div className="form-section">
              <h3 className="section-title">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                اطلاعات مکانی
              </h3>

              <div className="form-group">
                <label htmlFor="address">
                  آدرس
                  <span className="required">*</span>
                </label>
                <textarea
                  id="address"
                  name="address"
                  rows="3"
                  placeholder="آدرس کامل مکان..."
                  value={formData.address}
                  onChange={handleChange}
                  disabled={submitting}
                  className={errors.address ? "error" : ""}
                />
                {errors.address && (
                  <span className="error-text">{errors.address}</span>
                )}
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="coordinates">مختصات جغرافیایی</label>
                  <input
                    type="text"
                    id="coordinates"
                    name="coordinates"
                    placeholder="مثال: 36.2974,59.6067"
                    value={formData.coordinates}
                    onChange={handleChange}
                    disabled={submitting}
                  />
                  <small className="help-text">
                    عرض جغرافیایی، طول جغرافیایی
                  </small>
                </div>

                <div className="form-group">
                  <label htmlFor="service_hours">ساعات خدمات‌رسانی</label>
                  <input
                    type="text"
                    id="service_hours"
                    name="service_hours"
                    placeholder="مثال: 8 صبح تا 11 شب"
                    value={formData.service_hours}
                    onChange={handleChange}
                    disabled={submitting}
                  />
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
                </svg>
                اطلاعات تکمیلی
              </h3>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="capacity">ظرفیت (نفر)</label>
                  <input
                    type="number"
                    id="capacity"
                    name="capacity"
                    placeholder="100"
                    value={formData.capacity}
                    onChange={handleChange}
                    disabled={submitting}
                    className={errors.capacity ? "error" : ""}
                  />
                  {errors.capacity && (
                    <span className="error-text">{errors.capacity}</span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="average_cost">هزینه متوسط (تومان)</label>
                  <input
                    type="number"
                    id="average_cost"
                    name="average_cost"
                    placeholder="500000"
                    value={formData.average_cost}
                    onChange={handleChange}
                    disabled={submitting}
                    className={errors.average_cost ? "error" : ""}
                  />
                  {errors.average_cost && (
                    <span className="error-text">{errors.average_cost}</span>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="satisfaction_rate">نرخ رضایت (0-100)</label>
                <input
                  type="number"
                  id="satisfaction_rate"
                  name="satisfaction_rate"
                  placeholder="85"
                  min="0"
                  max="100"
                  step="0.1"
                  value={formData.satisfaction_rate}
                  onChange={handleChange}
                  disabled={submitting}
                  className={errors.satisfaction_rate ? "error" : ""}
                />
                {errors.satisfaction_rate && (
                  <span className="error-text">{errors.satisfaction_rate}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="features">امکانات</label>
                <input
                  type="text"
                  id="features"
                  name="features"
                  placeholder="مثال: پارکینگ، وای‌فای، فضای کودک"
                  value={formData.features}
                  onChange={handleChange}
                  disabled={submitting}
                />
                <small className="help-text">
                  امکانات را با ویرگول جدا کنید
                </small>
              </div>
            </div>

            <div className="form-actions">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => navigate("/my-locations")}
                disabled={submitting}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
                انصراف
              </button>
              <button
                type="submit"
                className="btn btn-primary loading-button"
                disabled={submitting}
              >
                {submitting ? (
                  <>
                    <span className="loading-spinner"></span>
                    در حال به‌روزرسانی...
                  </>
                ) : (
                  <>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    به‌روزرسانی مکان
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

export default EditLocation;
