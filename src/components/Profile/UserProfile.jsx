import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../Layout/Header';
import Footer from '../Layout/Footer';
import authService from '../../services/authService';
import '../../styles/profile.css';

const UserProfile = () => {
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  
  const [userType, setUserType] = useState('customer'); // 'customer' or 'provider'
  const [profileData, setProfileData] = useState({
    username: '',
    email: '',
    fullName: '',
    phone: '',
    address: '',
    bio: '',
    profileImage: null,
    // برای خدمات‌دهنده
    services: [],
    experience: '',
    rating: 0,
    completedJobs: 0
  });

  useEffect(() => {
    // بارگذاری اطلاعات کاربر
    // این بخش باید با API واقعی شما تکمیل شود
    const loadUserData = async () => {
      try {
        // فرض: API برای دریافت اطلاعات کاربر
        // const data = await authService.getUserProfile();
        // setProfileData(data);
        
        // داده‌های نمونه
        setProfileData({
          username: 'user123',
          email: 'user@example.com',
          fullName: 'علی احمدی',
          phone: '09123456789',
          address: 'تهران، خیابان آزادی',
          bio: 'من یک کاربر فعال هستم',
          profileImage: null,
          services: ['تعمیرات', 'نظافت'],
          experience: '۵ سال',
          rating: 4.5,
          completedJobs: 120
        });
      } catch (error) {
        console.error('خطا در بارگذاری اطلاعات:', error);
      }
    };

    if (!authService.isAuthenticated()) {
      navigate('/login');
      return;
    }

    loadUserData();
  }, [navigate]);

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      setLoading(true);
      await authService.uploadProfileImage(file);
      setMessage({ type: 'success', text: 'تصویر با موفقیت آپلود شد' });
      
      // بروزرسانی پیش‌نمایش
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileData(prev => ({ ...prev, profileImage: reader.result }));
      };
      reader.readAsDataURL(file);
    } catch (error) {
      setMessage({ type: 'error', text: error.message });
    } finally {
      setLoading(false);
    }
  };

  const handleSaveProfile = async () => {
    try {
      setLoading(true);
      // فراخوانی API برای بروزرسانی پروفایل
      // await authService.updateProfile(profileData);
      
      setMessage({ type: 'success', text: 'اطلاعات با موفقیت بروزرسانی شد' });
      setIsEditing(false);
    } catch (error) {
      setMessage({ type: 'error', text: error.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="profile-page">
      <Header />
      
      <main className="profile-main">
        <div className="profile-container">
          {/* نوار کناری */}
          <aside className="profile-sidebar">
            <div className="profile-card">
              <div className="profile-image-container">
                <img 
                  src={profileData.profileImage || 'https://via.placeholder.com/150'} 
                  alt="Profile" 
                  className="profile-image"
                />
                <label className="image-upload-btn">
                  <input 
                    type="file" 
                    accept="image/*" 
                    onChange={handleImageUpload}
                    disabled={loading}
                  />
                  📷
                </label>
              </div>
              
              <h2 className="profile-name">{profileData.fullName}</h2>
              <p className="profile-username">@{profileData.username}</p>
              
              <div className="user-type-toggle">
                <button 
                  className={`type-btn ${userType === 'customer' ? 'active' : ''}`}
                  onClick={() => setUserType('customer')}
                >
                  خدمات‌گیرنده
                </button>
                <button 
                  className={`type-btn ${userType === 'provider' ? 'active' : ''}`}
                  onClick={() => setUserType('provider')}
                >
                  خدمات‌دهنده
                </button>
              </div>

              {userType === 'provider' && (
                <div className="provider-stats">
                  <div className="stat-item">
                    <span className="stat-icon">⭐</span>
                    <div>
                      <div className="stat-value">{profileData.rating}</div>
                      <div className="stat-label">امتیاز</div>
                    </div>
                  </div>
                  <div className="stat-item">
                    <span className="stat-icon">✅</span>
                    <div>
                      <div className="stat-value">{profileData.completedJobs}</div>
                      <div className="stat-label">کار انجام شده</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </aside>

          {/* محتوای اصلی */}
          <div className="profile-content">
            {message.text && (
              <div className={`message ${message.type}`}>
                {message.text}
              </div>
            )}

            <div className="content-card">
              <div className="card-header">
                <h3>اطلاعات کاربری</h3>
                <button 
                  className="edit-btn"
                  onClick={() => setIsEditing(!isEditing)}
                >
                  {isEditing ? '❌ لغو' : '✏️ ویرایش'}
                </button>
              </div>

              <div className="form-grid">
                <div className="form-group">
                  <label>نام کامل</label>
                  <input 
                    type="text"
                    value={profileData.fullName}
                    onChange={(e) => setProfileData({...profileData, fullName: e.target.value})}
                    disabled={!isEditing}
                  />
                </div>

                <div className="form-group">
                  <label>ایمیل</label>
                  <input 
                    type="email"
                    value={profileData.email}
                    onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                    disabled={!isEditing}
                  />
                </div>

                <div className="form-group">
                  <label>شماره تماس</label>
                  <input 
                    type="tel"
                    value={profileData.phone}
                    onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                    disabled={!isEditing}
                  />
                </div>

                <div className="form-group full-width">
                  <label>آدرس</label>
                  <input 
                    type="text"
                    value={profileData.address}
                    onChange={(e) => setProfileData({...profileData, address: e.target.value})}
                    disabled={!isEditing}
                  />
                </div>

                <div className="form-group full-width">
                  <label>درباره من</label>
                  <textarea 
                    rows="4"
                    value={profileData.bio}
                    onChange={(e) => setProfileData({...profileData, bio: e.target.value})}
                    disabled={!isEditing}
                  />
                </div>

                {userType === 'provider' && (
                  <>
                    <div className="form-group">
                      <label>سابقه کاری</label>
                      <input 
                        type="text"
                        value={profileData.experience}
                        onChange={(e) => setProfileData({...profileData, experience: e.target.value})}
                        disabled={!isEditing}
                      />
                    </div>

                    <div className="form-group full-width">
                      <label>خدمات ارائه‌شده</label>
                      <input 
                        type="text"
                        value={profileData.services.join(', ')}
                        onChange={(e) => setProfileData({
                          ...profileData, 
                          services: e.target.value.split(',').map(s => s.trim())
                        })}
                        disabled={!isEditing}
                        placeholder="خدمات را با کاما جدا کنید"
                      />
                    </div>
                  </>
                )}
              </div>

              {isEditing && (
                <div className="form-actions">
                  <button 
                    className="btn btn-primary"
                    onClick={handleSaveProfile}
                    disabled={loading}
                  >
                    {loading ? 'در حال ذخیره...' : '💾 ذخیره تغییرات'}
                  </button>
                </div>
              )}
            </div>

            {/* تاریخچه */}
            <div className="content-card">
              <div className="card-header">
                <h3>
                  {userType === 'customer' ? '📋 درخواست‌های من' : '💼 کارهای انجام شده'}
                </h3>
              </div>
              
              <div className="history-list">
                <div className="history-item">
                  <div className="history-icon">🔧</div>
                  <div className="history-content">
                    <h4>تعمیر لوله کشی</h4>
                    <p>۱۴۰۴/۰۸/۲۰</p>
                  </div>
                  <span className="history-status completed">تکمیل شده</span>
                </div>
                
                <div className="history-item">
                  <div className="history-icon">🧹</div>
                  <div className="history-content">
                    <h4>نظافت منزل</h4>
                    <p>۱۴۰۴/۰۸/۱۵</p>
                  </div>
                  <span className="history-status pending">در انتظار</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default UserProfile;
