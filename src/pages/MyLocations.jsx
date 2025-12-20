import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Layout/Header';
import Footer from '../components/Layout/Footer';
import locationService from '../services/locationService';
// import '../styles/myLocations.css';

const MyLocations = () => {
    const navigate = useNavigate();
    const [locations, setLocations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [sortBy, setSortBy] = useState('created_at');
    const [filterStatus, setFilterStatus] = useState('all');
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
        fetchMyLocations();
    }, [sortBy, filterStatus]);

    const fetchMyLocations = async () => {
        try {
            setLoading(true);
            setError('');
            const storedUser = JSON.parse(localStorage.getItem('user') || 'null');
            const userId = storedUser?.id;
            const data = await locationService.getRecreationalLocations({
                ordering: sortBy === 'created_at' ? '-created_at' : sortBy,
                status: filterStatus !== 'all' ? filterStatus : undefined,
                user: userId,   // ⬅️ این خط را اضافه کردیم
            });

            setLocations(data);
        } catch (error) {
            if(error.message == "Given token not valid for any token type"){
                alert("گوساله لاگین کن");
                navigate(`/landing`);
                
            }else if(error.message == "شما خدمات دهنده نیستید!"){
                navigate(`/home`)
            }
            else{
                setError(error.message);
            }
        } finally {
            setLoading(false);
        }
    };


    const handleEdit = (locationId) => {
        navigate(`/edit-location/${locationId}`);
    };

    const handleDelete = async (locationId) => {
        if (window.confirm('آیا از حذف این مکان اطمینان دارید؟')) {
            try {
                await locationService.deleteLocation(locationId);
                setLocations(locations.filter(loc => loc.id !== locationId));
            } catch (err) {
                alert('خطا در حذف مکان');
                console.error(err);
            }
        }
    };

    const getStatusLabel = (status) => {
        const labels = {
            open: 'باز',
            closed: 'بسته',
            busy: 'شلوغ',
            maintenance: 'در حال تعمیر',
        };
        return labels[status] || status;
    };

    const getStatusClass = (status) => {
        return `status-badge status-${status}`;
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

            <div className="my-locations-container">
                <div className="page-header">
                    <h1>مکان‌های من</h1>
                    {/* <button
            className="btn btn-primary"
            onClick={() => navigate('/create-location')}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M10 5v10M5 10h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            افزودن مکان جدید
          </button> */}
                </div>

                {error && (
                    <div className="error-message">{error}</div>
                )}

                <div className="filters-bar">
                    <div className="filter-group">
                        <label>مرتب‌سازی:</label>
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="filter-select"
                        >
                            <option value="created_at">جدیدترین</option>
                            <option value="name">نام</option>
                            <option value="satisfaction_rate">رضایت</option>
                            <option value="average_cost">هزینه</option>
                        </select>
                    </div>

                    <div className="filter-group">
                        <label>وضعیت:</label>
                        <select
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                            className="filter-select"
                        >
                            <option value="all">همه</option>
                            <option value="open">باز</option>
                            <option value="closed">بسته</option>
                            <option value="busy">شلوغ</option>
                            <option value="maintenance">در حال تعمیر</option>
                        </select>
                    </div>
                </div>

                {locations.length === 0 ? (
                    <div className="empty-state">
                        <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
                            <circle cx="40" cy="40" r="38" stroke="#e0e0e0" strokeWidth="4" />
                            <path d="M40 20v40M20 40h40" stroke="#e0e0e0" strokeWidth="4" strokeLinecap="round" />
                        </svg>
                        <h3>هنوز مکانی ثبت نکرده‌اید</h3>
                        <p>برای شروع، اولین مکان خود را اضافه کنید</p>
                        <button
                            className="btn btn-primary"
                            onClick={() => navigate('/create-location')}
                        >
                            افزودن مکان
                        </button>
                    </div>
                ) : (
                    <div className="locations-grid">
                        {locations.map((location) => (
                            <div key={location.id} className="location-item">
                                <div className="location-header-section">
                                    <div className="location-title-section">
                                        <h3>{location.name}</h3>
                                        <span className={getStatusClass(location.status)}>
                                            {getStatusLabel(location.status)}
                                        </span>
                                    </div>
                                    {location.verified && (
                                        <span className="verified-badge" title="تایید شده">
                                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                                <path d="M6 10l3 3 5-6" stroke="#4CAF50" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                <circle cx="10" cy="10" r="8" stroke="#4CAF50" strokeWidth="2" />
                                            </svg>
                                        </span>
                                    )}
                                </div>

                                <div className="location-info-section">
                                    <div className="info-item">
                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                            <path d="M8 1a5 5 0 00-5 5c0 3.5 5 9 5 9s5-5.5 5-9a5 5 0 00-5-5z" stroke="#666" strokeWidth="1.5" />
                                            <circle cx="8" cy="6" r="2" stroke="#666" strokeWidth="1.5" />
                                        </svg>
                                        <span>{location.address}</span>
                                    </div>

                                    {location.phone_number && (
                                        <div className="info-item">
                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                                <path d="M2 3a1 1 0 011-1h2.5a1 1 0 011 .8l.5 2a1 1 0 01-.3 1l-1.2 1a9 9 0 004.7 4.7l1-1.2a1 1 0 011-.3l2 .5a1 1 0 01.8 1V13a1 1 0 01-1 1A12 12 0 012 3z" stroke="#666" strokeWidth="1.5" />
                                            </svg>
                                            <span>{location.phone_number}</span>
                                        </div>
                                    )}

                                    {location.service_hours && (
                                        <div className="info-item">
                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                                <circle cx="8" cy="8" r="6" stroke="#666" strokeWidth="1.5" />
                                                <path d="M8 4v4l3 2" stroke="#666" strokeWidth="1.5" strokeLinecap="round" />
                                            </svg>
                                            <span>{location.service_hours}</span>
                                        </div>
                                    )}
                                </div>

                                <div className="location-stats">
                                    {location.satisfaction_rate && (
                                        <div className="stat-item">
                                            <span className="stat-label">رضایت:</span>
                                            <span className="stat-value">{location.satisfaction_rate}%</span>
                                        </div>
                                    )}
                                    {location.capacity && (
                                        <div className="stat-item">
                                            <span className="stat-label">ظرفیت:</span>
                                            <span className="stat-value">{location.capacity} نفر</span>
                                        </div>
                                    )}
                                    {location.average_cost && (
                                        <div className="stat-item">
                                            <span className="stat-label">هزینه:</span>
                                            <span className="stat-value">{location.average_cost.toLocaleString()} تومان</span>
                                        </div>
                                    )}
                                </div>

                                {location.description && (
                                    <p className="location-description">{location.description}</p>
                                )}

                                <div className="location-actions">
                                    <button
                                        className="btn btn-edit"
                                        onClick={() => navigate(`/edit-location/${location.id}`)}
                                    >
                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                            <path d="M11.5 2.5l2 2L6 12H4v-2l7.5-7.5z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M10 4l2 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                                        </svg>
                                        ویرایش
                                    </button>
                                    <button
                                        className="btn btn-delete"
                                        onClick={() => handleDelete(location.id)}
                                    >
                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                            <path d="M3 4h10M5 4V3a1 1 0 011-1h4a1 1 0 011 1v1M6 7v4M10 7v4M4 4v9a1 1 0 001 1h6a1 1 0 001-1V4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                                        </svg>
                                        حذف
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <Footer />
        </div>
    );
};

export default MyLocations;
