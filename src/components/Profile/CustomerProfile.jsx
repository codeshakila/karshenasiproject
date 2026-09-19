import React, { useState, useEffect } from 'react';
import profileService from '../../services/profileService';
import { getFriendlyErrorMessage } from '../../services/apiClient';
import Footer from '../Layout/Footer';
import { useNavigate } from 'react-router-dom';
// import '../../styles/profile.css';
import "../../styles/userprofile.css";

const CustomerProfile = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [updateLoading, setUpdateLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone_number: '',
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const data = await profileService.getProfile();
      setProfile(data);
      setFormData({
        first_name: data.first_name || '',
        last_name: data.last_name || '',
        email: data.email || '',
        phone_number: data.phone_number || '',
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

  const displayName = `${profile?.first_name || ''} ${profile?.last_name || ''}`.trim() || profile?.username || 'کاربر کجا برم؟';
  const joinedDate = profile?.date_joined || profile?.created_at
    ? new Date(profile.date_joined || profile.created_at).toLocaleDateString('fa-IR')
    : 'ثبت نشده';
  const fullName = profile?.full_name ||
    `${profile?.first_name || ''} ${profile?.last_name || ''}`.trim();

  return (
    <div className="profile-page customer-profile-page">
      <div className="profile-container">
        <div className="profile-page-topbar">
          <button
            type="button"
            className="profile-back-button"
            onClick={() => navigate(-1)}
            aria-label="بازگشت به صفحه قبل"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
          </button>
        </div>

        <div className="profile-header">
          <div className="profile-header-copy">
            <span className="profile-eyebrow">حساب شخصی شما</span>
            <h1>پروفایل کاربری</h1>
            <p className="profile-subtitle">اطلاعاتت را مدیریت کن و تجربه‌ی بهتری برای کشف مکان‌ها بساز.</p>
          </div>
        </div>

        {successMessage && (
          <div className="success-message">{successMessage}</div>
        )}

        {errorMessage && (
          <div className="error-message">{errorMessage}</div>
        )}

        <section className="profile-welcome-card">
          <div className="profile-welcome-icon" aria-hidden="true">✦</div>
          <div className="profile-welcome-copy">
            <span>خوش آمدی،</span>
            <h2>{displayName}</h2>
            <p>پروفایل تو آماده است؛ هر زمان خواستی اطلاعاتت را به‌روز کن.</p>
          </div>
          <div className="profile-account-status">
            <span>وضعیت حساب</span>
            <strong><i aria-hidden="true"></i> فعال</strong>
          </div>
        </section>

        <div className="profile-content">
          <div className="profile-sidebar">
            <div className="profile-summary">
              <span className="profile-summary-label">حساب کاربری</span>
              <h2>{displayName}</h2>
              <p>{profile?.username ? `@${profile.username}` : 'عضو کجا برم؟'}</p>
            </div>

            <div className="profile-summary-divider"></div>

              <div className="profile-stats">
                <div className="stat-item">
                  <span className="stat-icon" aria-hidden="true">@</span>
                  <div className="stat-copy">
                    <span className="stat-label">نام کاربری</span>
                    <span className="stat-value">{profile?.username || '-'}</span>
                  </div>
                </div>
                <div className="stat-item">
                  <span className="stat-icon" aria-hidden="true">◷</span>
                  <div className="stat-copy">
                    <span className="stat-label">تاریخ عضویت</span>
                    <span className="stat-value">{joinedDate}</span>
                  </div>
                </div>
              </div>
          </div>

          <div className="profile-main">
            <div className="profile-card">
              <div className="card-header">
                <div className="card-heading">
                  <span className="card-icon" aria-hidden="true">◎</span>
                  <div>
                    <span className="card-kicker">جزئیات حساب</span>
                    <h2>اطلاعات شخصی</h2>
                  </div>
                </div>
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

                  <div className="form-actions">
                    <button 
                      type="submit" 
                      className="btn btn-primary loading-button"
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
                      <span className="info-icon" aria-hidden="true">@</span>
                      <div className="info-copy">
                        <span className="info-label">نام کاربری</span>
                        <span className="info-value">{profile?.username || '-'}</span>
                      </div>
                    </div>
                    <div className="info-item">
                      <span className="info-icon" aria-hidden="true">✦</span>
                      <div className="info-copy">
                        <span className="info-label">نام و نام خانوادگی</span>
                        <span className="info-value">{fullName || '-'}</span>
                      </div>
                    </div>
                  </div>

                  <div className="info-row">
                    <div className="info-item">
                      <span className="info-icon" aria-hidden="true">✉</span>
                      <div className="info-copy">
                        <span className="info-label">ایمیل</span>
                        <span className="info-value">{profile?.email || '-'}</span>
                      </div>
                    </div>
                    <div className="info-item">
                      <span className="info-icon" aria-hidden="true">⌕</span>
                      <div className="info-copy">
                        <span className="info-label">شماره تماس</span>
                        <span className="info-value">{profile?.phone_number || '-'}</span>
                      </div>
                    </div>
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
