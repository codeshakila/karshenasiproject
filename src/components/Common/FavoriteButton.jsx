// src/components/Common/FavoriteButton.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import locationService from '../../services/locationService';
import authService from '../../services/authService';
import { getFriendlyErrorMessage } from '../../services/apiClient';
// import './FavoriteButton.css';

const FavoriteButton = ({ locationId, initialIsFavorite = false, size = 'medium', showLabel = false }) => {
  const navigate = useNavigate();
  const [isFavorite, setIsFavorite] = useState(initialIsFavorite);
  const [isLoading, setIsLoading] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (!authService.isAuthenticated()) return;

    checkFavoriteStatus();
  }, [locationId]);

  const checkFavoriteStatus = async () => {
    try {
      const status = await locationService.isFavorite(locationId);
      setIsFavorite(status);
    } catch (error) {
      console.error('Error checking favorite status:', error);
    }
  };

  const handleToggle = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (isLoading) return;

    if (!authService.isAuthenticated()) {
      navigate(`/login?next=${encodeURIComponent(`/locations/${locationId}`)}`, {
        state: {
          authMessage: 'برای افزودن مکان به علاقه‌مندی‌ها ابتدا وارد حساب کاربری خود شوید.',
        },
      });
      return;
    }

    try {
      setIsLoading(true);
      setIsAnimating(true);

      const result = await locationService.toggleFavorite(locationId, isFavorite);
      setIsFavorite(result.is_favorite);

      // ارسال event سفارشی برای به‌روزرسانی سایر کامپوننت‌ها
      window.dispatchEvent(new CustomEvent('favoriteToggled', {
        detail: { locationId, isFavorite: result.is_favorite }
      }));

      setTimeout(() => setIsAnimating(false), 600);
    } catch (error) {
      const message = getFriendlyErrorMessage(
        error,
        'تغییر وضعیت علاقه‌مندی انجام نشد. لطفاً دوباره تلاش کنید.'
      );
      console.error('خطا در تغییر وضعیت علاقه‌مندی:', error);
      
      // اگر توکن منقضی شده، کاربر را به صفحه ورود هدایت کن
      if (error.status === 401 || error.status === 403) {
        alert(`${message}\n\nلطفاً دوباره وارد حساب شوید.`);
        window.location.href = '/login';
      } else {
        alert(message);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const sizeClasses = {
    small: 'favorite-btn-small',
    medium: 'favorite-btn-medium',
    large: 'favorite-btn-large',
  };

  return (
    <button
      className={`favorite-btn ${sizeClasses[size]} ${isFavorite ? 'is-favorite' : ''} ${
        isAnimating ? 'animating' : ''
      } ${isLoading ? 'loading' : ''}`}
      onClick={handleToggle}
      disabled={isLoading}
      title={isFavorite ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'}
      aria-label={isFavorite ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'}
    >
      <svg
        viewBox="0 0 24 24"
        fill={isFavorite ? 'currentColor' : 'none'}
        stroke="currentColor"
        className="favorite-icon"
      >
        <path
          d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {showLabel && (
        <span className="favorite-label">
          {isFavorite ? 'ذخیره شده' : 'ذخیره'}
        </span>
      )}
    </button>
  );
};

export default FavoriteButton;
