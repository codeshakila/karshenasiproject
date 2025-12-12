import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Layout/Header';
import Footer from '../components/Layout/Footer';
import locationService from '../services/locationService';
import '../styles/locationForm.css';

const CreateLocation = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
  const checkProviderAccess = async () => {
    try {
      // اعتبارسنجی توکن از سمت سرور
      await locationService.validateUser();
      setLoading(true);
      
      // بررسی user_type از localStorage
      const user_type = localStorage.getItem("user_type");
      if (user_type == "serviceuser") {
        setErrorMessage('شما دسترسی به این بخش ندارید');
        navigate('/home');
        return;
      }else if(user_type != "serviceprovider"){
        navigate('/landing');
      }
      
      // اگر هر دو شرط برقرار بود، کاربر می‌تواند به صفحه دسترسی داشته باشد
    } catch (error) {
      setErrorMessage(error.message || 'شما دسترسی به این بخش ندارید');
      navigate('/landing');
      
    } finally {
      setLoading(false);
    }
  };

  checkProviderAccess();
}, [navigate]);


  const [formData, setFormData] = useState({
    name: '',
    address: '',
    phone_number: '',
    service_hours: '',
    capacity: '',
    booking_link: '',
    navigation_link: '',
    description: '',
    coordinates: '',
    features: '',
    average_cost: '',
    satisfaction_rate: '',
    distance: '',
    status: 'open',
    verified: false,
  });


  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
    setErrorMessage('');
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'نام مکان الزامی است';
    }

    if (!formData.address.trim()) {
      newErrors.address = 'آدرس الزامی است';
    }

    if (!formData.phone_number.trim()) {
      newErrors.phone_number = 'شماره تماس الزامی است';
    } else if (!/^[\d\s\-+()]+$/.test(formData.phone_number)) {
      newErrors.phone_number = 'شماره تماس معتبر نیست';
    }

    if (!formData.service_hours.trim()) {
      newErrors.service_hours = 'ساعات خدمات رسانی الزامی است';
    }

    if (formData.coordinates && !/^-?\d+\.?\d*,-?\d+\.?\d*$/.test(formData.coordinates.trim())) {
      newErrors.coordinates = 'فرمت مختصات باید به صورت lat,lng باشد (مثال: 36.2974,59.6067)';
    }

    if (formData.booking_link && !isValidUrl(formData.booking_link)) {
      newErrors.booking_link = 'لینک رزرو معتبر نیست';
    }

    if (formData.navigation_link && !isValidUrl(formData.navigation_link)) {
      newErrors.navigation_link = 'لینک مسیریابی معتبر نیست';
    }

    if (formData.average_cost && isNaN(formData.average_cost)) {
      newErrors.average_cost = 'میانگین هزینه باید عدد باشد';
    }

    if (formData.satisfaction_rate) {
      const rate = parseFloat(formData.satisfaction_rate);
      if (isNaN(rate) || rate < 0 || rate > 100) {
        newErrors.satisfaction_rate = 'درصد رضایت باید بین 0 تا 100 باشد';
      }
    }

    if (formData.capacity && isNaN(formData.capacity)) {
      newErrors.capacity = 'ظرفیت باید عدد باشد';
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
    setErrorMessage('');
    setSuccessMessage('');

    try {
      const dataToSend = {
        ...formData,
        capacity: formData.capacity ? parseInt(formData.capacity) : null,
        average_cost: formData.average_cost ? parseFloat(formData.average_cost) : null,
        satisfaction_rate: formData.satisfaction_rate ? parseFloat(formData.satisfaction_rate) : null,
        distance: formData.distance ? parseFloat(formData.distance) : null,
        features: formData.features ? formData.features.split(',').map(f => f.trim()).filter(f => f) : [],
        booking_link: formData.booking_link || null,
        navigation_link: formData.navigation_link || null,
        coordinates: formData.coordinates || null,
        description: formData.description || null,
      };

      await locationService.createLocation(dataToSend);
      setSuccessMessage('مکان با موفقیت ایجاد شد!');

      setTimeout(() => {
        navigate('/my-locations');
      }, 2000);
    } catch (error) {
      setErrorMessage(error.message || 'خطا در ایجاد مکان');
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
            <h1>ایجاد مکان جدید</h1>
            <p>اطلاعات مکان را با دقت وارد کنید</p>
          </div>

          {successMessage && (
            <div className="alert alert-success">{successMessage}</div>
          )}

          {errorMessage && (
            <div className="alert alert-error">{errorMessage}</div>
          )}

          <form onSubmit={handleSubmit} className="location-form">
            <div className="form-section">
              <h3 className="section-title">اطلاعات اصلی</h3>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">نام مکان</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="نام مکان را وارد کنید"
                    disabled={loading}
                  />
                  {errors.name && <span className="error-text">{errors.name}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="phone_number">شماره تماس</label>
                  <input
                    type="text"
                    id="phone_number"
                    name="phone_number"
                    value={formData.phone_number}
                    onChange={handleChange}
                    placeholder="09123456789"
                    disabled={loading}
                  />
                  {errors.phone_number && <span className="error-text">{errors.phone_number}</span>}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="address">آدرس</label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="آدرس کامل مکان"
                  disabled={loading}
                />
                {errors.address && <span className="error-text">{errors.address}</span>}
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="service_hours">ساعات خدمات رسانی</label>
                  <input
                    type="text"
                    id="service_hours"
                    name="service_hours"
                    value={formData.service_hours}
                    onChange={handleChange}
                    placeholder="مثال: 8 صبح تا 10 شب"
                    disabled={loading}
                  />
                  {errors.service_hours && <span className="error-text">{errors.service_hours}</span>}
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
                  />
                  {errors.capacity && <span className="error-text">{errors.capacity}</span>}
                </div>
              </div>
            </div>

            <div className="form-section">
              <h3 className="section-title">موقعیت و لینک‌ها</h3>

              <div className="form-group">
                <label htmlFor="coordinates">مختصات جغرافیایی</label>
                <input
                  type="text"
                  id="coordinates"
                  name="coordinates"
                  value={formData.coordinates}
                  onChange={handleChange}
                  placeholder="مثال: 36.2974,59.6067"
                  disabled={loading}
                />
                <small className="help-text">فرمت: latitude,longitude</small>
                {errors.coordinates && <span className="error-text">{errors.coordinates}</span>}
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="booking_link">لینک رزرو</label>
                  <input
                    type="url"
                    id="booking_link"
                    name="booking_link"
                    value={formData.booking_link}
                    onChange={handleChange}
                    placeholder="https://example.com/booking"
                    disabled={loading}
                  />
                  {errors.booking_link && <span className="error-text">{errors.booking_link}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="navigation_link">لینک مسیریابی</label>
                  <input
                    type="url"
                    id="navigation_link"
                    name="navigation_link"
                    value={formData.navigation_link}
                    onChange={handleChange}
                    placeholder="https://maps.google.com/..."
                    disabled={loading}
                  />
                  {errors.navigation_link && <span className="error-text">{errors.navigation_link}</span>}
                </div>
              </div>
            </div>

            <div className="form-section">
              <h3 className="section-title">جزئیات و ویژگی‌ها</h3>

              <div className="form-group">
                <label htmlFor="description">توضیحات</label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="توضیحات کامل درباره مکان"
                  rows="4"
                  disabled={loading}
                />
              </div>

              <div className="form-group">
                <label htmlFor="features">ویژگی‌ها</label>
                <input
                  type="text"
                  id="features"
                  name="features"
                  value={formData.features}
                  onChange={handleChange}
                  placeholder="پارکینگ, وای‌فای, غذا (با کاما جدا کنید)"
                  disabled={loading}
                />
                <small className="help-text">ویژگی‌ها را با کاما از هم جدا کنید</small>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="average_cost">میانگین هزینه (تومان)</label>
                  <input
                    type="number"
                    id="average_cost"
                    name="average_cost"
                    value={formData.average_cost}
                    onChange={handleChange}
                    placeholder="0"
                    disabled={loading}
                  />
                  {errors.average_cost && <span className="error-text">{errors.average_cost}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="satisfaction_rate">درصد رضایت (0-100)</label>
                  <input
                    type="number"
                    id="satisfaction_rate"
                    name="satisfaction_rate"
                    value={formData.satisfaction_rate}
                    onChange={handleChange}
                    placeholder="0"
                    step="0.1"
                    min="0"
                    max="100"
                    disabled={loading}
                  />
                  {errors.satisfaction_rate && <span className="error-text">{errors.satisfaction_rate}</span>}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="distance">فاصله (کیلومتر)</label>
                  <input
                    type="number"
                    id="distance"
                    name="distance"
                    value={formData.distance}
                    onChange={handleChange}
                    placeholder="0"
                    step="0.1"
                    disabled={loading}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="status">وضعیت</label>
                  <select
                    id="status"
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    disabled={loading}
                  >
                    <option value="open">فعال</option>
                    <option value="closed">بسته</option>
                    <option value="busy">شلوغ</option>
                    <option value="maintenance">در حال تعمیر</option>
                  </select>
                </div>
              </div>

              <div className="form-group checkbox-group">
                <label>
                  <input
                    type="checkbox"
                    name="verified"
                    checked={formData.verified}
                    onChange={handleChange}
                    disabled={loading}
                  />
                  <span>مکان تایید شده است</span>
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
                انصراف
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
              >
                {loading ? 'در حال ایجاد...' : 'ایجاد مکان'}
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
