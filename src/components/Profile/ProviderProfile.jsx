import React, { useState } from 'react';
import Header from '../Common/Header';
import Footer from '../Common/Footer';
import '../../styles/profile.css';

const ProviderProfile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    businessName: 'هتل درویشی',
    ownerName: 'محمد رضایی',
    email: 'hotel@example.com',
    phone: '۰۵۱-۳۸۴۵۶۷۸۹',
    address: 'مشهد، خیابان امام رضا، کوچه ۱۲',
    category: 'هتل',
    description: 'هتلی با امکانات عالی در نزدیکی حرم مطهر',
    businessLicense: '۱۲۳۴۵۶۷۸۹۰',
    avatar: null
  });

  const [services, setServices] = useState([
    {
      id: 1,
      name: 'اتاق دو تخته',
      price: '۱,۵۰۰,۰۰۰ تومان',
      status: 'فعال',
      bookings: 45
    },
    {
      id: 2,
      name: 'اتاق یک تخته',
      price: '۱,۰۰۰,۰۰۰ تومان',
      status: 'فعال',
      bookings: 32
    }
  ]);

  const [stats, setStats] = useState({
    totalBookings: 156,
    activeServices: 5,
    rating: 4.8,
    reviews: 89
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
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
      <Header userType="provider" />
      
      <main className="profile-container">
        <div className="profile-sidebar">
          <div className="profile-card">
            <div className="avatar-section">
              <div className="avatar-wrapper business-avatar">
                {profileData.avatar ? (
                  <img src={profileData.avatar} alt="لوگو کسب‌وکار" className="avatar-image" />
                ) : (
                  <div className="avatar-placeholder">
                    <span className="avatar-initial">
                      {profileData.businessName.charAt(0)}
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
                  تغییر لوگو
                </label>
              )}
            </div>
            <h2 className="profile-name">{profileData.businessName}</h2>
            <p className="profile-role">سرویس‌دهنده</p>
            <span className="business-badge">{profileData.category}</span>
          </div>

          <div className="stats-card">
            <div className="stat-item">
              <div className="stat-value">{stats.totalBookings}</div>
              <div className="stat-label">رزرو کل</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">{stats.activeServices}</div>
              <div className="stat-label">خدمات فعال</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">{stats.rating} ⭐</div>
              <div className="stat-label">امتیاز</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">{stats.reviews}</div>
              <div className="stat-label">نظرات</div>
            </div>
          </div>

          <nav className="profile-nav">
            <a href="#info" className="profile-nav-item active">
              اطلاعات کسب‌وکار
            </a>
            <a href="#services" className="profile-nav-item">
              خدمات من
            </a>
            <a href="#bookings" className="profile-nav-item">
              رزروها
            </a>
            <a href="#reviews" className="profile-nav-item">
              نظرات مشتریان
            </a>
            <a href="#financial" className="profile-nav-item">
              مالی
            </a>
            <a href="#settings" className="profile-nav-item">
              تنظیمات
            </a>
          </nav>
        </div>

        <div className="profile-content">
          <div className="content-section" id="info">
            <div className="section-header">
              <h3 className="section-title">اطلاعات کسب‌وکار</h3>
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
                  <label className="form-label">نام کسب‌وکار</label>
                  <input
                    type="text"
                    name="businessName"
                    className="form-input"
                    value={profileData.businessName}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">نام مدیر</label>
                  <input
                    type="text"
                    name="ownerName"
                    className="form-input"
                    value={profileData.ownerName}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />
                </div>
              </div>

              <div className="form-row">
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

                <div className="form-group">
                  <label className="form-label">تلفن</label>
                  <input
                    type="tel"
                    name="phone"
                    className="form-input"
                    value={profileData.phone}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">آدرس</label>
                <input
                  type="text"
                  name="address"
                  className="form-input"
                  value={profileData.address}
                  onChange={handleChange}
                  disabled={!isEditing}
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">دسته‌بندی</label>
                  <select
                    name="category"
                    className="form-input"
                    value={profileData.category}
                    onChange={handleChange}
                    disabled={!isEditing}
                  >
                    <option value="هتل">هتل</option>
                    <option value="رستوران">رستوران</option>
                    <option value="تور">تور</option>
                    <option value="جاذبه">جاذبه گردشگری</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">شماره پروانه</label>
                  <input
                    type="text"
                    name="businessLicense"
                    className="form-input"
                    value={profileData.businessLicense}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">توضیحات</label>
                <textarea
                  name="description"
                  className="form-textarea"
                  rows="4"
                  value={profileData.description}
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

          <div className="content-section" id="services">
            <div className="section-header">
              <h3 className="section-title">خدمات من</h3>
              <button className="btn btn-primary btn-sm">
                + افزودن خدمت جدید
              </button>
            </div>
            
            <div className="services-grid">
              {services.map(service => (
                <div key={service.id} className="service-card">
                  <div className="service-header">
                    <h4 className="service-name">{service.name}</h4>
                    <span className={`service-status status-${service.status === 'فعال' ? 'active' : 'inactive'}`}>
                      {service.status}
                    </span>
                  </div>
                  <div className="service-details">
                    <p className="service-price">{service.price}</p>
                    <p className="service-bookings">
                      رزروها: {service.bookings}
                    </p>
                  </div>
                  <div className="service-actions">
                    <button className="btn-action">ویرایش</button>
                    <button className="btn-action">مشاهده</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="content-section" id="bookings">
            <h3 className="section-title">رزروهای اخیر</h3>
            <div className="bookings-table">
              <table>
                <thead>
                  <tr>
                    <th>نام مشتری</th>
                    <th>خدمت</th>
                    <th>تاریخ</th>
                    <th>وضعیت</th>
                    <th>عملیات</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>علی محمدی</td>
                    <td>اتاق دو تخته</td>
                    <td>۱۴۰۴/۰۸/۲۰</td>
                    <td><span className="status-badge status-pending">در انتظار</span></td>
                    <td><button className="btn-action">مشاهده</button></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ProviderProfile;
