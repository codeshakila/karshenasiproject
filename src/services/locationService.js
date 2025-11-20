// src/services/locationService.js
const API_BASE_URL = 'http://127.0.0.1:8000';

class LocationService {
  async getRecreationalLocations(filters = {}) {
    try {
      const queryParams = new URLSearchParams(filters).toString();
      const response = await fetch(
        `${API_BASE_URL}/api/locations/?${queryParams}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('access_token')}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error('خطا در دریافت اطلاعات');
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.warn('استفاده از داده‌های Mock:', error);
      
      // داده‌های Mock برای مشهد
      return [
        {
          id: 1,
          name: 'پارک ملت',
          latitude: 36.2974,
          longitude: 59.6067,
          category: 'park',
          rating: 4.5,
          address: 'مشهد، خیابان احمدآباد',
          hours: '۶ صبح تا ۱۱ شب',
          description: 'یکی از زیباترین پارک‌های مشهد',
        },
        {
          id: 2,
          name: 'بازار رضا',
          latitude: 36.2879,
          longitude: 59.6158,
          category: 'shopping',
          rating: 4.3,
          address: 'مشهد، حرم مطهر',
          hours: '۸ صبح تا ۱۰ شب',
          description: 'بازار سنتی و تاریخی',
        },
        {
          id: 3,
          name: 'رستوران سنتی شاندیز',
          latitude: 36.3965,
          longitude: 59.2923,
          category: 'restaurant',
          rating: 4.7,
          address: 'شاندیز، بلوار اصلی',
          hours: '۱۲ ظهر تا ۱۲ شب',
          description: 'غذاهای اصیل ایرانی',
        },
        {
          id: 4,
          name: 'موزه آستان قدس',
          latitude: 36.2884,
          longitude: 59.6162,
          category: 'museum',
          rating: 4.6,
          address: 'مشهد، حرم مطهر',
          hours: '۸ صبح تا ۸ شب',
          description: 'موزه تاریخی و فرهنگی',
        },
        {
          id: 5,
          name: 'آبشار توس',
          latitude: 36.4555,
          longitude: 59.5179,
          category: 'nature',
          rating: 4.4,
          address: 'توس، روستای تختی',
          hours: 'همه روز',
          description: 'منظره زیبای طبیعی',
        },
        {
          id: 6,
          name: 'کافه تک درخت',
          latitude: 36.3121,
          longitude: 59.5443,
          category: 'cafe',
          rating: 4.2,
          address: 'مشهد، بلوار وکیل آباد',
          hours: '۱۰ صبح تا ۱۲ شب',
          description: 'فضای دنج و آرام',
        },
      ];
    }
  }

  async searchLocations(query) {
    try {
      const response = await fetch(
        `${API_BASE_URL}/api/locations/search/?q=${encodeURIComponent(query)}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('access_token')}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error('خطا در جستجو');
      }

      return await response.json();
    } catch (error) {
      console.error('خطا در جستجو:', error);
      throw error;
    }
  }

  async getLocationDetails(id) {
    try {
      const response = await fetch(`${API_BASE_URL}/api/locations/${id}/`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('access_token')}`,
        },
      });

      if (!response.ok) {
        throw new Error('خطا در دریافت جزئیات');
      }

      return await response.json();
    } catch (error) {
      console.error('خطا در دریافت جزئیات:', error);
      throw error;
    }
  }
}

export default new LocationService();
