import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Layout/Header';
import Footer from '../components/Layout/Footer';
import locationService from '../services/locationService';
// import '../styles/locationForm.css';

const CreateLocation = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    const checkProviderAccess = async () => {
      try {
        await locationService.validateUser();
        setLoading(true);

        const user_type = localStorage.getItem("user_type");
        if (user_type == "serviceuser") {
          setErrorMessage('شما دسترسی به این بخش ندارید');
          navigate('/home');
          return;
        } else if(user_type != "serviceprovider"){
          navigate('/landing');
        }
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
    category: 'restaurant',
    address: '',
    phone_number: '',
    start_time: '',
    end_time: '',
    capacity: '',
    location_link: '',
    description: '',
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

    if (!formData.category) {
      newErrors.category = 'عنوان مکان الزامی است';
    }

    if (!formData.address.trim()) {
      newErrors.address = 'آدرس الزامی است';
    }

    if (!formData.phone_number.trim()) {
      newErrors.phone_number = 'شماره تماس الزامی است';
    } else if (!/^[\d\s\-+()]+$/.test(formData.phone_number)) {
      newErrors.phone_number = 'شماره تماس معتبر نیست';
    }

    if (!formData.start_time.trim()) {
      newErrors.start_time = 'ساعت شروع الزامی است';
    }

    if (!formData.end_time.trim()) {
      newErrors.end_time = 'ساعت پایان الزامی است';
    }

    if (formData.location_link && !isValidUrl(formData.location_link)) {
      newErrors.location_link = 'لینک مکان معتبر نیست';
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
                  <label htmlFor="name">نام مکان *</label>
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
                  <label htmlFor="category">عنوان مکان *</label>
                  <select
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    disabled={loading}
                  >
                    <option value="restaurant">رستوران</option>
                    <option value="park">پارک</option>
                    <option value="water_park">پارک آبی</option>
                    <option value="cafe">کافی‌شاپ</option>
                    <option value="museum">موزه</option>
                    <option value="cinema">سینما</option>
                    <option value="shopping_center">مرکز خرید</option>
                  </select>
                  {errors.category && <span className="error-text">{errors.category}</span>}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="phone_number">شماره تماس *</label>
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

              <div className="form-group">
                <label htmlFor="address">آدرس *</label>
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
                  <label htmlFor="start_time">ساعت شروع *</label>
                  <input
                    type="time"
                    id="start_time"
                    name="start_time"
                    value={formData.start_time}
                    onChange={handleChange}
                    disabled={loading}
                  />
                  {errors.start_time && <span className="error-text">{errors.start_time}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="end_time">ساعت پایان *</label>
                  <input
                    type="time"
                    id="end_time"
                    name="end_time"
                    value={formData.end_time}
                    onChange={handleChange}
                    disabled={loading}
                  />
                  {errors.end_time && <span className="error-text">{errors.end_time}</span>}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="capacity">ظرفیت (نفر)</label>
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

            <div className="form-section">
              <h3 className="section-title">لینک و توضیحات</h3>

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
                />
                <small className="help-text">لینک وب‌سایت یا صفحه مکان</small>
                {errors.location_link && <span className="error-text">{errors.location_link}</span>}
              </div>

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
