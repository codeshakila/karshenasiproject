import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import profileService from '../../services/profileService';
import { getFriendlyErrorMessage } from '../../services/apiClient';
import Header from '../Layout/Header';
import Footer from '../Layout/Footer';
// import '../../styles/profile.css';
import "../../styles/userprofile.css";
const API_BASE_URL = 'http://127.0.0.1:8000';

const CustomerProfile = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [updateLoading, setUpdateLoading] = useState(false);
  const [imageLoading, setImageLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone_number: '',
    bio: '',
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const data = await profileService.getProfile();
      setProfile(data.profile_image);
      setFormData({
        first_name: data.first_name || '',
        last_name: data.last_name || '',
        email: data.email || '',
        phone_number: data.phone_number || '',
        bio: data.bio || '',
      });
    } catch (error) {
      setErrorMessage(
        getFriendlyErrorMessage(error, 'دریافت اطلاعات پروفایل انجام نشد')
      );
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setErrorMessage('حجم فایل نباید بیشتر از 5 مگابایت باشد');
      return;
    }

    if (!file.type.startsWith('image/')) {
      setErrorMessage('فقط فایل‌های تصویری مجاز هستند');
      return;
    }

    try {
      setImageLoading(true);
      setErrorMessage('');
      const response = await profileService.uploadProfileImage(file);
      setSuccessMessage('تصویر پروفایل با موفقیت آپلود شد');
      
      await fetchProfile();
      
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (error) {
      setErrorMessage(getFriendlyErrorMessage(error, 'آپلود تصویر انجام نشد'));
    } finally {
      setImageLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      setUpdateLoading(true);
      setErrorMessage('');
      setSuccessMessage('');
      await profileService.updateProfile(formData);
      setSuccessMessage('اطلاعات با موفقیت به‌روزرسانی شد');
      
      await fetchProfile();
      setIsEditing(false);
      
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (error) {
      setErrorMessage(
        getFriendlyErrorMessage(error, 'به‌روزرسانی اطلاعات انجام نشد')
      );
    } finally {
      setUpdateLoading(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      first_name: profile.first_name || '',
      last_name: profile.last_name || '',
      email: profile.email || '',
      phone_number: profile.phone_number || '',
      bio: profile.bio || '',
    });
    setIsEditing(false);
    setErrorMessage('');
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>در حال بارگذاری اطلاعات...</p>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <Header />
      <div className="profile-container">
        <div className="profile-header">
          <h1>پروفایل کاربری</h1>
          <p className="profile-subtitle">مشاهده و ویرایش اطلاعات شخصی</p>
        </div>

        {successMessage && (
          <div className="success-message">{successMessage}</div>
        )}

        {errorMessage && (
          <div className="error-message">{errorMessage}</div>
        )}

        <div className="profile-content">
          <div className="profile-sidebar">
            <div className="profile-image-section">
              <div className="profile-image-wrapper">
                {imageLoading ? (
                  <div className="image-loading">
                    <div className="spinner"></div>
                  </div>
                ) : (
                  <img 
                    src={`${API_BASE_URL}${profile}`} 
                    alt="Profile" 
                    className="profile-image"
                  />
                )}
              </div>
              
              <label htmlFor="profile-image-upload" className="upload-button">
                <input
                  type="file"
                  id="profile-image-upload"
                  accept="image/*"
                  onChange={handleImageUpload}
                  style={{ display: 'none' }}
                  disabled={imageLoading}
                />
                <span className="upload-icon">📷</span>
                تغییر عکس پروفایل
              </label>

              <div className="profile-stats">
                <div className="stat-item">
                  <span className="stat-label">نام کاربری</span>
                  <span className="stat-value">{profile?.username}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">تاریخ عضویت</span>
                  <span className="stat-value">
                    {profile?.date_joined ? new Date(profile.date_joined).toLocaleDateString('fa-IR') : '-'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="profile-main">
            <div className="profile-card">
              <div className="card-header">
                <h2>اطلاعات شخصی</h2>
                {!isEditing && (
                  <button 
                    className="btn-edit" 
                    onClick={() => setIsEditing(true)}
                  >
                    <span className="edit-icon">✎</span>
                    ویرایش اطلاعات
                  </button>
                )}
              </div>

              {isEditing ? (
                <form onSubmit={handleSubmit} className="profile-form">
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="first_name" className="form-label">نام</label>
                      <input
                        type="text"
                        id="first_name"
                        name="first_name"
                        className="form-input"
                        value={formData.first_name}
                        onChange={handleChange}
                        placeholder="نام خود را وارد کنید"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="last_name" className="form-label">نام خانوادگی</label>
                      <input
                        type="text"
                        id="last_name"
                        name="last_name"
                        className="form-input"
                        value={formData.last_name}
                        onChange={handleChange}
                        placeholder="نام خانوادگی خود را وارد کنید"
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="email" className="form-label">ایمیل</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        className="form-input"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="example@email.com"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="phone_number" className="form-label">شماره تماس</label>
                      <input
                        type="tel"
                        id="phone_number"
                        name="phone_number"
                        className="form-input"
                        value={formData.phone_number}
                        onChange={handleChange}
                        placeholder="09123456789"
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="bio" className="form-label">درباره من</label>
                    <textarea
                      id="bio"
                      name="bio"
                      className="form-textarea"
                      value={formData.bio}
                      onChange={handleChange}
                      placeholder="چند خط درباره خودتان بنویسید..."
                      rows="4"
                    />
                  </div>

                  <div className="form-actions">
                    <button 
                      type="submit" 
                      className="btn btn-primary"
                      disabled={updateLoading}
                    >
                      {updateLoading ? (
                        <>
                          در حال ذخیره...
                          <span className="loading-spinner"></span>
                        </>
                      ) : (
                        '✓ ذخیره تغییرات'
                      )}
                    </button>
                    <button 
                      type="button" 
                      className="btn btn-secondary"
                      onClick={handleCancel}
                      disabled={updateLoading}
                    >
                      ✕ انصراف
                    </button>
                  </div>
                </form>
              ) : (
                <div className="profile-info">
                  <div className="info-row">
                    <div className="info-item">
                      <span className="info-label">نام</span>
                      <span className="info-value">{profile?.first_name || '-'}</span>
                    </div>
                    <div className="info-item">
                      <span className="info-label">نام خانوادگی</span>
                      <span className="info-value">{profile?.last_name || '-'}</span>
                    </div>
                  </div>

                  <div className="info-row">
                    <div className="info-item">
                      <span className="info-label">ایمیل</span>
                      <span className="info-value">{profile?.email || '-'}</span>
                    </div>
                    <div className="info-item">
                      <span className="info-label">شماره تماس</span>
                      <span className="info-value">{profile?.phone_number || '-'}</span>
                    </div>
                  </div>

                  <div className="info-item full-width">
                    <span className="info-label">درباره من</span>
                    <span className="info-value">{profile?.bio || 'اطلاعاتی وارد نشده است'}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default CustomerProfile;
