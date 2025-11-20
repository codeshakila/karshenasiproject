import React, { useState, useEffect } from 'react';
import Header from '../Common/Header';
import Footer from '../Common/Footer';
import '../../styles/profile.css';

const ClientProfile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    username: 'علی محمدی',
    email: 'ali@example.com',
    phone: '۰۹۱۲۳۴۵۶۷۸۹',
    city: 'مشهد',
    bio: 'علاقه‌مند به سفر و گردشگری',
    avatar: null
  });

  const [bookingHistory, setBookingHistory] = useState([
    {
      id: 1,
      serviceName: 'هتل درویشی',
      date: '۱۴۰۴/۰۸/۱۰',
      status: 'تکمیل شده',
      rating: 5
    },
    {
      id: 2,
      serviceName: 'رستوران سنتی',
      date: '۱۴۰۴/۰۸/۱۵',
      status: 'در انتظار',
      rating: null
    }
  ]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // ارسال داده به سرور
    setIsEditing(false);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileData(prev => ({
          ...prev,
          avatar: reader.result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="page-wrapper">
      <Header userType="client" />
      
      <main className="profile-container">
        <div className="profile-sidebar">
          <div className="profile-card">
            <div className="avatar-section">
              <div className="avatar-wrapper">
                {profileData.avatar ? (
                  <img src={profileData.avatar} alt="پروفایل" className="avatar-image" />
                ) : (
                  <div className="avatar-placeholder">
                    <span className="avatar-initial">
                      {profileData.username.charAt(0)}
                    </span>
                  </div>
                )}
              </div>
              {isEditing && (
                <label className="avatar-upload-btn">
                  <input 
                    type="file" 
                    accept="image/*" 
                    onChange={handleImageChange}
                    hidden
                  />
                  تغییر عکس
                </label>
              )}
            </div>
            <h2 className="profile-name">{profileData.username}</h2>
            <p className="profile-role">سرویس‌گیرنده</p>
          </div>

          <nav className="profile-nav">
            <a href="#info" className="profile-nav-item active">
              اطلاعات شخصی
            </a>
            <a href="#bookings" className="profile-nav-item">
              رزرو‌های من
            </a>
            <a href="#favorites" className="profile-nav-item">
              علاقه‌مندی‌ها
            </a>
            <a href="#reviews" className="profile-nav-item">
              نظرات من
            </a>
            <a href="#settings" className="profile-nav-item">
              تنظیمات
            </a>
          </nav>
        </div>

        <div className="profile-content">
          <div className="content-section" id="info">
            <div className="section-header">
              <h3 className="section-title">اطلاعات شخصی</h3>
              <button 
                className="btn-edit"
                onClick={() => setIsEditing(!isEditing)}
              >
                {isEditing ? 'لغو' : 'ویرایش'}
              </button>
            </div>

            <form onSubmit={handleSubmit} className="profile-form">
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">نام و نام خانوادگی</label>
                  <input
                    type="text"
                    name="username"
                    className="form-input"
                    value={profileData.username}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">ایمیل</label>
                  <input
                    type="email"
                    name="email"
                    className="form-input"
                    value={profileData.email}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">شماره تماس</label>
                  <input
                    type="tel"
                    name="phone"
                    className="form-input"
                    value={profileData.phone}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">شهر</label>
                  <input
                    type="text"
                    name="city"
                    className="form-input"
                    value={profileData.city}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">درباره من</label>
                <textarea
                  name="bio"
                  className="form-textarea"
                  rows="4"
                  value={profileData.bio}
                  onChange={handleChange}
                  disabled={!isEditing}
                />
              </div>

              {isEditing && (
                <button type="submit" className="btn btn-primary">
                  ذخیره تغییرات
                </button>
              )}
            </form>
          </div>

          <div className="content-section" id="bookings">
            <h3 className="section-title">رزرو‌های من</h3>
            <div className="bookings-list">
              {bookingHistory.map(booking => (
                <div key={booking.id} className="booking-card">
                  <div className="booking-info">
                    <h4 className="booking-service">{booking.serviceName}</h4>
                    <p className="booking-date">تاریخ: {booking.date}</p>
                    <span className={`booking-status status-${booking.status === 'تکمیل شده' ? 'completed' : 'pending'}`}>
                      {booking.status}
                    </span>
                  </div>
                  {booking.rating && (
                    <div className="booking-rating">
                      {'⭐'.repeat(booking.rating)}
                    </div>
                  )}
                  {!booking.rating && booking.status === 'تکمیل شده' && (
                    <button className="btn-rate">ثبت نظر</button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="content-section" id="favorites">
            <h3 className="section-title">علاقه‌مندی‌ها</h3>
            <p className="empty-state">هنوز چیزی به علاقه‌مندی‌ها اضافه نکرده‌اید</p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ClientProfile;
