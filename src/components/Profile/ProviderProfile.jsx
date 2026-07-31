// src/pages/ProviderProfile.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../Layout/Header';
import Footer from '../Layout/Footer';
import authService from '../../services/authService';
// import '../../styles/profile.css';
import locationService from '../../services/locationService';
import "../../styles/providerprofile.css";
const API_BASE_URL = 'http://127.0.0.1:8000';

const ProviderProfile = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    bio: '',
    business_name: '',
    business_address: '',
    business_description: '',
  });
  /* Front-end access is intentionally unrestricted.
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
}, [navigate]); */
  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const data = await authService.getProfile();
      setProfile(data.profile_image);
      setFormData({
        first_name: data.first_name || '',
        last_name: data.last_name || '',
        email: data.email || '',
        phone: data.phone || '',
        bio: data.bio || '',
        business_name: data.business_name || '',
        business_address: data.business_address || '',
        business_description: data.business_description || '',
      });
    } catch (err) {
      setError('خطا در دریافت اطلاعات پروفایل');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setError('');
      setSuccess('');
      await authService.updateProfile(formData);
      setSuccess('اطلاعات با موفقیت به‌روزرسانی شد');
      setIsEditing(false);
      fetchProfile();
    } catch (err) {
      setError('خطا در به‌روزرسانی اطلاعات');
      console.error(err);
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (file) {
      try {
        setError('');
        setSuccess('');
        await authService.uploadProfileImage(file);
        setSuccess('تصویر با موفقیت آپلود شد');
        fetchProfile();
      } catch (err) {
        setError('خطا در آپلود تصویر');
        console.error(err);
      }
    }
  };

  if (loading) {
    return (
      <div className="profile-page">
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
    <div className="profile-page">
      <Header />

      <div className="profile-container">
        <div className="profile-header">
          <h1>پروفایل سرویس‌دهنده</h1>
          <p className="profile-subtitle">مدیریت اطلاعات و خدمات کسب‌وکار</p>
        </div>

        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <div className="profile-content">
          {/* بخش سمت چپ: تصویر و آمار */}
          <div className="profile-sidebar">
            <div className="profile-image-section">
              <div className="profile-image-wrapper">
                {profile ? (
                  <img 
                    src={`${API_BASE_URL}${profile}`} 
                    alt="Profile" 
                    className="profile-image"
                  />
                ) : (
                  <div className="profile-image-placeholder provider">
                    <span className="profile-initials">
                      {profile?.first_name?.[0]}
                      {profile?.last_name?.[0]}
                    </span>
                  </div>
                )}
              </div>

              <label htmlFor="image-upload" className="upload-btn">
                📷 تغییر تصویر
              </label>
              <input
                id="image-upload"
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                style={{ display: 'none' }}
              />

              {profile?.business_name && (
                <h3 className="business-name">{profile.business_name}</h3>
              )}
            </div>

            <div className="profile-stats provider">
              <div className="stat-item">
                <span className="stat-icon">⭐</span>
                <div className="stat-info">
                  <span className="stat-label">امتیاز</span>
                  <span className="stat-value">
                    {profile?.rating || '۰.۰'} / ۵.۰
                  </span>
                </div>
              </div>

              <div className="stat-item">
                <span className="stat-icon">📦</span>
                <div className="stat-info">
                  <span className="stat-label">تعداد خدمات</span>
                  <span className="stat-value">
                    {profile?.services?.length || 0} خدمت
                  </span>
                </div>
              </div>

              <div className="stat-item">
                <span className="stat-icon">
                  {profile?.is_active ? '✅' : '❌'}
                </span>
                <div className="stat-info">
                  <span className="stat-label">وضعیت</span>
                  <span
                    className={`stat-value ${
                      profile?.is_active ? 'active' : 'inactive'
                    }`}
                  >
                    {profile?.is_active ? 'فعال' : 'غیرفعال'}
                  </span>
                </div>
              </div>

              <div className="stat-item">
                <span className="stat-icon">📅</span>
                <div className="stat-info">
                  <span className="stat-label">عضویت از</span>
                  <span className="stat-value">
                    {profile?.date_joined
                      ? new Date(profile.date_joined).toLocaleDateString(
                          'fa-IR'
                        )
                      : '-'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* بخش اصلی: اطلاعات و فرم */}
          <div className="profile-main">
            {/* اطلاعات شخصی و کسب‌وکار */}
            <div className="profile-card">
              <div className="profile-card-header">
                <h2>اطلاعات پروفایل</h2>
                {!isEditing ? (
                  <button className="btn-edit" onClick={() => setIsEditing(true)}>
                    ✏️ ویرایش
                  </button>
                ) : null}
              </div>

              {isEditing ? (
                <form onSubmit={handleSubmit} className="profile-form">
                  <h3 className="form-section-title">اطلاعات شخصی</h3>

                  <div className="form-row">
                    <div className="form-group">
                      <label>نام</label>
                      <input
                        type="text"
                        name="first_name"
                        value={formData.first_name}
                        onChange={handleInputChange}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label>نام خانوادگی</label>
                      <input
                        type="text"
                        name="last_name"
                        value={formData.last_name}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>ایمیل</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label>شماره تماس</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>درباره من</label>
                    <textarea
                      name="bio"
                      value={formData.bio}
                      onChange={handleInputChange}
                      placeholder="توضیحات کوتاه درباره خودتان..."
                    />
                  </div>

                  <hr className="form-divider" />

                  <h3 className="form-section-title">اطلاعات کسب‌وکار</h3>

                  <div className="form-group">
                    <label>نام کسب‌وکار</label>
                    <input
                      type="text"
                      name="business_name"
                      value={formData.business_name}
                      onChange={handleInputChange}
                      placeholder="نام شرکت یا کسب‌وکار خود را وارد کنید"
                    />
                  </div>

                  <div className="form-group">
                    <label>آدرس کسب‌وکار</label>
                    <input
                      type="text"
                      name="business_address"
                      value={formData.business_address}
                      onChange={handleInputChange}
                      placeholder="آدرس دقیق محل کسب‌وکار"
                    />
                  </div>

                  <div className="form-group">
                    <label>توضیحات کسب‌وکار</label>
                    <textarea
                      name="business_description"
                      value={formData.business_description}
                      onChange={handleInputChange}
                      placeholder="توضیحات کامل درباره کسب‌وکار و خدمات خود..."
                    />
                  </div>

                  <div className="form-actions">
                    <button type="submit" className="btn-save">
                      💾 ذخیره تغییرات
                    </button>
                    <button
                      type="button"
                      className="btn-cancel"
                      onClick={() => {
                        setIsEditing(false);
                        fetchProfile();
                      }}
                    >
                      ❌ انصراف
                    </button>
                  </div>
                </form>
              ) : (
                <div className="profile-info">
                  <div className="info-section">
                    <h4>اطلاعات شخصی</h4>

                    <div className="info-item">
                      <span className="info-label">نام و نام خانوادگی:</span>
                      <span className="info-value">
                        {profile?.first_name} {profile?.last_name}
                      </span>
                    </div>

                    <div className="info-item">
                      <span className="info-label">ایمیل:</span>
                      <span className="info-value">{profile?.email}</span>
                    </div>

                    <div className="info-item">
                      <span className="info-label">شماره تماس:</span>
                      <span className="info-value">{profile?.phone}</span>
                    </div>

                    {profile?.bio && (
                      <div className="info-item bio">
                        <span className="info-label">درباره من:</span>
                        <span className="info-value">{profile.bio}</span>
                      </div>
                    )}
                  </div>

                  <hr className="info-divider" />

                  <div className="info-section">
                    <h4>اطلاعات کسب‌وکار</h4>

                    {profile?.business_name && (
                      <div className="info-item">
                        <span className="info-label">نام کسب‌وکار:</span>
                        <span className="info-value">
                          {profile.business_name}
                        </span>
                      </div>
                    )}

                    {profile?.business_address && (
                      <div className="info-item">
                        <span className="info-label">آدرس:</span>
                        <span className="info-value">
                          {profile.business_address}
                        </span>
                      </div>
                    )}

                    {profile?.business_description && (
                      <div className="info-item bio">
                        <span className="info-label">توضیحات کسب‌وکار:</span>
                        <span className="info-value">
                          {profile.business_description}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* بخش خدمات فعال */}
            <div className="profile-card">
              <div className="profile-card-header">
                <h2>خدمات من</h2>
                <button
                  className="btn-add-service"
                  onClick={() => navigate('/add-service')}
                >
                  ➕ افزودن خدمت جدید
                </button>
              </div>

              <div className="services-grid">
                {profile?.services && profile.services.length > 0 ? (
                  profile.services.map((service) => (
                    <div key={service.id} className="service-card">
                      <div className="service-header">
                        <h4>{service.name}</h4>
                        <span
                          className={`service-status ${
                            service.is_active ? 'active' : 'inactive'
                          }`}
                        >
                          {service.is_active ? 'فعال' : 'غیرفعال'}
                        </span>
                      </div>
                      <p className="service-description">
                        {service.description}
                      </p>
                      <div className="service-footer">
                        <span className="service-price">
                          {service.price
                            ? `${service.price.toLocaleString('fa-IR')} تومان`
                            : 'رایگان'}
                        </span>
                        <button className="btn-edit-service">ویرایش</button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="empty-state">
                    <span className="empty-icon">📦</span>
                    <p>هنوز خدمتی اضافه نکرده‌اید</p>
                    <button
                      className="btn-primary"
                      onClick={() => navigate('/add-service')}
                    >
                      افزودن اولین خدمت
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* بخش تنظیمات */}
            <div className="profile-card">
              <h2>تنظیمات حساب</h2>
              <div className="settings-list">
                <button
                  className="setting-item"
                  onClick={() => navigate('/reset-password')}
                >
                  <span className="setting-icon">🔒</span>
                  <div className="setting-info">
                    <span className="setting-title">تغییر رمز عبور</span>
                    <span className="setting-desc">
                      رمز عبور خود را تغییر دهید
                    </span>
                  </div>
                  <span className="setting-arrow">←</span>
                </button>

                <button
                  className="setting-item"
                  onClick={() => navigate('/notifications')}
                >
                  <span className="setting-icon">🔔</span>
                  <div className="setting-info">
                    <span className="setting-title">تنظیمات اعلان‌ها</span>
                    <span className="setting-desc">
                      مدیریت اعلان‌های دریافتی
                    </span>
                  </div>
                  <span className="setting-arrow">←</span>
                </button>

                <button
                  className="setting-item"
                  onClick={() => navigate('/logout')}
                >
                  <span className="setting-icon">🚪</span>
                  <div className="setting-info">
                    <span className="setting-title">خروج از حساب</span>
                    <span className="setting-desc">
                      از حساب کاربری خود خارج شوید
                    </span>
                  </div>
                  <span className="setting-arrow">←</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ProviderProfile;
