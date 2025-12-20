import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Header from '../components/Layout/Header';
import Footer from '../components/Layout/Footer';
import locationService from '../services/locationService';
// import '../styles/locationForm.css';

const EditLocation = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: 'restaurant',
    address: '',
    phone_number: '',
    service_hours: '',
    average_cost: '',
    capacity: '',
    satisfaction_rate: '',
    coordinates: '',
    features: '',
    status: 'open',
  });
  const [errors, setErrors] = useState({});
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
  useEffect(() => {
    fetchLocationData();
  }, [id]);

  const fetchLocationData = async () => {
    try {
      setLoading(true);
      const data = await locationService.getLocationDetails(id);
      setFormData({
        name: data.name || '',
        description: data.description || '',
        category: data.category || 'restaurant',
        address: data.address || '',
        phone_number: data.phone_number || '',
        service_hours: data.service_hours || '',
        average_cost: data.average_cost || '',
        capacity: data.capacity || '',
        satisfaction_rate: data.satisfaction_rate || '',
        coordinates: data.coordinates || '',
        features: data.features || '',
        status: data.status || 'open',
      });
    } catch (err) {
      setError('خطا در بارگذاری اطلاعات مکان');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'نام مکان الزامی است';
    }

    if (!formData.category) {
      newErrors.category = 'دسته‌بندی الزامی است';
    }

    if (!formData.address.trim()) {
      newErrors.address = 'آدرس الزامی است';
    }

    if (formData.phone_number && !/^09\d{9}$/.test(formData.phone_number)) {
      newErrors.phone_number = 'شماره تلفن نامعتبر است';
    }

    if (formData.average_cost && isNaN(formData.average_cost)) {
      newErrors.average_cost = 'هزینه باید عدد باشد';
    }

    if (formData.capacity && isNaN(formData.capacity)) {
      newErrors.capacity = 'ظرفیت باید عدد باشد';
    }

    if (formData.satisfaction_rate) {
      const rate = parseFloat(formData.satisfaction_rate);
      if (isNaN(rate) || rate < 0 || rate > 100) {
        newErrors.satisfaction_rate = 'نرخ رضایت باید بین ۰ تا ۱۰۰ باشد';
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
    setError('');

    try {
      const submitData = {
        ...formData,
        average_cost: formData.average_cost ? parseFloat(formData.average_cost) : null,
        capacity: formData.capacity ? parseInt(formData.capacity) : null,
        satisfaction_rate: formData.satisfaction_rate ? parseFloat(formData.satisfaction_rate) : null,
      };

      await locationService.updateLocation(id, submitData);
      navigate('/my-locations');
    } catch (err) {
      setError(err.message || 'خطا در به‌روزرسانی مکان');
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="page-container">
        <Header />
        <div className="loading-container">
          <div className="spinner"></div>
          <p>در حال بارگذاری...</p>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="page-container">
      <Header />

      <div className="location-form-container">
        <div className="form-header">
          <h1>ویرایش مکان</h1>
          <p>اطلاعات مکان خود را به‌روزرسانی کنید</p>
        </div>

        {error && (
          <div className="error-message">{error}</div>
        )}

        <form onSubmit={handleSubmit} className="location-form">
          <div className="form-section">
            <h3>اطلاعات اصلی</h3>

            <div className="form-group">
              <label htmlFor="name" className="form-label">نام مکان *</label>
              <input
                type="text"
                id="name"
                name="name"
                className="form-input"
                placeholder="مثال: رستوران سنتی شاندیز"
                value={formData.name}
                onChange={handleChange}
                disabled={submitting}
              />
              {errors.name && <span className="form-error">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="category" className="form-label">دسته‌بندی *</label>
              <select
                id="category"
                name="category"
                className="form-input"
                value={formData.category}
                onChange={handleChange}
                disabled={submitting}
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
              {errors.category && <span className="form-error">{errors.category}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="status" className="form-label">وضعیت *</label>
              <select
                id="status"
                name="status"
                className="form-input"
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
              <label htmlFor="description" className="form-label">توضیحات</label>
              <textarea
                id="description"
                name="description"
                className="form-input"
                rows="4"
                placeholder="توضیحات کامل درباره مکان..."
                value={formData.description}
                onChange={handleChange}
                disabled={submitting}
              />
            </div>
          </div>

          <div className="form-section">
            <h3>اطلاعات تماس و مکان</h3>

            <div className="form-group">
              <label htmlFor="address" className="form-label">آدرس *</label>
              <textarea
                id="address"
                name="address"
                className="form-input"
                rows="2"
                placeholder="آدرس کامل مکان..."
                value={formData.address}
                onChange={handleChange}
                disabled={submitting}
              />
              {errors.address && <span className="form-error">{errors.address}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="coordinates" className="form-label">مختصات جغرافیایی</label>
              <input
                type="text"
                id="coordinates"
                name="coordinates"
                className="form-input"
                placeholder="مثال: 36.2974,59.6067"
                value={formData.coordinates}
                onChange={handleChange}
                disabled={submitting}
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone_number" className="form-label">شماره تماس</label>
              <input
                type="tel"
                id="phone_number"
                name="phone_number"
                className="form-input"
                placeholder="09123456789"
                value={formData.phone_number}
                onChange={handleChange}
                disabled={submitting}
              />
              {errors.phone_number && <span className="form-error">{errors.phone_number}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="service_hours" className="form-label">ساعات خدمات‌رسانی</label>
              <input
                type="text"
                id="service_hours"
                name="service_hours"
                className="form-input"
                placeholder="مثال: ۸ صبح تا ۱۱ شب"
                value={formData.service_hours}
                onChange={handleChange}
                disabled={submitting}
              />
            </div>
          </div>

          <div className="form-section">
            <h3>اطلاعات تکمیلی</h3>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="capacity" className="form-label">ظرفیت (نفر)</label>
                <input
                  type="number"
                  id="capacity"
                  name="capacity"
                  className="form-input"
                  placeholder="۱۰۰"
                  value={formData.capacity}
                  onChange={handleChange}
                  disabled={submitting}
                />
                {errors.capacity && <span className="form-error">{errors.capacity}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="average_cost" className="form-label">هزینه متوسط (تومان)</label>
                <input
                  type="number"
                  id="average_cost"
                  name="average_cost"
                  className="form-input"
                  placeholder="۵۰۰۰۰۰"
                  value={formData.average_cost}
                  onChange={handleChange}
                  disabled={submitting}
                />
                {errors.average_cost && <span className="form-error">{errors.average_cost}</span>}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="satisfaction_rate" className="form-label">نرخ رضایت (۰-۱۰۰)</label>
              <input
                type="number"
                id="satisfaction_rate"
                name="satisfaction_rate"
                className="form-input"
                placeholder="۸۵"
                min="0"
                max="100"
                step="0.1"
                value={formData.satisfaction_rate}
                onChange={handleChange}
                disabled={submitting}
              />
              {errors.satisfaction_rate && <span className="form-error">{errors.satisfaction_rate}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="features" className="form-label">امکانات</label>
              <input
                type="text"
                id="features"
                name="features"
                className="form-input"
                placeholder="مثال: پارکینگ، وای‌فای، فضای کودک"
                value={formData.features}
                onChange={handleChange}
                disabled={submitting}
              />
              <small className="form-hint">امکانات را با ویرگول جدا کنید</small>
            </div>
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigate('/my-locations')}
              disabled={submitting}
            >
              انصراف
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={submitting}
            >
              {submitting ? 'در حال به‌روزرسانی...' : 'به‌روزرسانی مکان'}
            </button>
          </div>
        </form>
      </div>

      <Footer />
    </div>
  );
};

export default EditLocation;
