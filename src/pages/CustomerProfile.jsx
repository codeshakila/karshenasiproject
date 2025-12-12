// src/pages/CustomerProfile.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Layout/Header';
import Footer from '../components/Layout/Footer';
import authService from '../services/authService';
import '../styles/profile.css';
import locationService from '../services/locationService';

const CustomerProfile = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone_number: '',
    bio: '',
  });
  useEffect(() => {
    const checkProviderAccess = async () => {
      try {
        // اعتبارسنجی توکن از سمت سرور
        await locationService.validateUser();
        setLoading(true);
        
        // بررسی user_type از localStorage
        const user_type = localStorage.getItem("user_type");
        if (user_type == "serviceprovider") {
          setErrorMessage('شما دسترسی به این بخش ندارید');
          navigate('/home1');
          return;
        }else if(user_type != "serviceuser"){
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
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await authService.getProfile();
      setProfile(data);
      setFormData({
        first_name: data.first_name || '',
        last_name: data.last_name || '',
        email: data.email || '',
        phone_number: data.phone_number || '',
        bio: data.bio || '',
      });
    } catch (err) {
      setError(err.message || 'خطا در بارگذاری اطلاعات پروفایل');
      if (err.message.includes('توکن')) {
        setTimeout(() => navigate('/login'), 2000);
      }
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
    setSaving(true);
    setError('');
    setSuccess('');

    try {
      const updatedData = await authService.updateProfile(formData);
      setProfile(updatedData);
      setSuccess('اطلاعات پروفایل با موفقیت به‌روزرسانی شد');
      setEditing(false);
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.message || 'خطا در به‌روزرسانی پروفایل');
    } finally {
      setSaving(false);
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      setSaving(true);
      await authService.uploadProfileImage(file);
      await fetchProfile();
      setSuccess('تصویر پروفایل با موفقیت آپلود شد');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.message || 'خطا در آپلود تصویر');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="profile-page">
        <Header />
        <div className="loading-container">
          <div className="spinner"></div>
          <p>در حال بارگذاری اطلاعات...</p>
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
          <h1>پروفایل من</h1>
          <p className="profile-subtitle">مشاهده و ویرایش اطلاعات شخصی</p>
        </div>

        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <div className="profile-content">
          {/* بخش تصویر پروفایل */}
          <div className="profile-sidebar">
            <div className="profile-image-section">
              <div className="profile-image-wrapper">
                {profile?.profile_image ? (
                  <img
                    src={profile.profile_image}
                    alt="Profile"
                    className="profile-image"
                  />
                ) : (
                  <div className="profile-image-placeholder">
                    <span className="profile-initials">
                      {formData.first_name?.[0] || 'ک'}
                      {formData.last_name?.[0] || 'ک'}
                    </span>
                  </div>
                )}
              </div>

              <label htmlFor="image-upload" className="upload-btn">
                <input
                  type="file"
                  id="image-upload"
                  accept="image/*"
                  onChange={handleImageUpload}
                  style={{ display: 'none' }}
                />
                📷 تغییر تصویر
              </label>
            </div>

            <div className="profile-stats">
              <div className="stat-item">
                <span className="stat-icon">📅</span>
                <div className="stat-info">
                  <span className="stat-label">تاریخ عضویت</span>
                  <span className="stat-value">
                    {profile?.date_joined
                      ? new Date(profile.date_joined).toLocaleDateString('fa-IR')
                      : '-'}
                  </span>
                </div>
              </div>

              <div className="stat-item">
                <span className="stat-icon">✅</span>
                <div className="stat-info">
                  <span className="stat-label">وضعیت حساب</span>
                  <span className={`stat-value ${profile?.is_active ? 'active' : 'inactive'}`}>
                    {profile?.is_active ? 'فعال' : 'غیرفعال'}
                  </span>
                </div>
              </div>

              <div className="stat-item">
                <span className="stat-icon">👤</span>
                <div className="stat-info">
                  <span className="stat-label">نوع کاربری</span>
                  <span className="stat-value">سرویس‌گیرنده</span>
                </div>
              </div>
            </div>
          </div>

          {/* بخش اطلاعات */}
          <div className="profile-main">
            <div className="profile-card">
              <div className="profile-card-header">
                <h2>اطلاعات شخصی</h2>
                {!editing && (
                  <button
                    className="btn-edit"
                    onClick={() => setEditing(true)}
                  >
                    ✏️ ویرایش
                  </button>
                )}
              </div>

              {editing ? (
                <form onSubmit={handleSubmit} className="profile-form">
                  <div className="form-row">
                    <div className="form-group">
                      <label>نام</label>
                      <input
                        type="text"
                        name="first_name"
                        value={formData.first_name}
                        onChange={handleInputChange}
                        placeholder="نام خود را وارد کنید"
                      />
                    </div>

                    <div className="form-group">
                      <label>نام خانوادگی</label>
                      <input
                        type="text"
                        name="last_name"
                        value={formData.last_name}
                        onChange={handleInputChange}
                        placeholder="نام خانوادگی خود را وارد کنید"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>ایمیل</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="ایمیل خود را وارد کنید"
                    />
                  </div>

                  <div className="form-group">
                    <label>شماره تلفن</label>
                    <input
                      type="tel"
                      name="phone_number"
                      value={formData.phone_number}
                      onChange={handleInputChange}
                      placeholder="شماره تلفن خود را وارد کنید"
                    />
                  </div>

                  <div className="form-group">
                    <label>درباره من</label>
                    <textarea
                      name="bio"
                      value={formData.bio}
                      onChange={handleInputChange}
                      placeholder="توضیحات کوتاهی درباره خود بنویسید..."
                      rows="4"
                    />
                  </div>

                  <div className="form-actions">
                    <button
                      type="submit"
                      className="btn-save"
                      disabled={saving}
                    >
                      {saving ? 'در حال ذخیره...' : '💾 ذخیره تغییرات'}
                    </button>
                    <button
                      type="button"
                      className="btn-cancel"
                      onClick={() => {
                        setEditing(false);
                        setFormData({
                          first_name: profile.first_name || '',
                          last_name: profile.last_name || '',
                          email: profile.email || '',
                          phone_number: profile.phone_number || '',
                          bio: profile.bio || '',
                        });
                      }}
                      disabled={saving}
                    >
                      ❌ انصراف
                    </button>
                  </div>
                </form>
              ) : (
                <div className="profile-info">
                  <div className="info-item">
                    <span className="info-label">👤 نام و نام خانوادگی:</span>
                    <span className="info-value">
                      {profile?.first_name && profile?.last_name
                        ? `${profile.first_name} ${profile.last_name}`
                        : 'تکمیل نشده'}
                    </span>
                  </div>

                  <div className="info-item">
                    <span className="info-label">📧 ایمیل:</span>
                    <span className="info-value">
                      {profile?.email || 'تکمیل نشده'}
                    </span>
                  </div>

                  <div className="info-item">
                    <span className="info-label">📱 شماره تلفن:</span>
                    <span className="info-value">
                      {profile?.phone_number || 'تکمیل نشده'}
                    </span>
                  </div>

                  <div className="info-item">
                    <span className="info-label">🔑 نام کاربری:</span>
                    <span className="info-value">
                      {profile?.username || 'تکمیل نشده'}
                    </span>
                  </div>

                  {profile?.bio && (
                    <div className="info-item bio">
                      <span className="info-label">📝 درباره من:</span>
                      <p className="info-value">{profile.bio}</p>
                    </div>
                  )}
                </div>
              )}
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

export default CustomerProfile;
