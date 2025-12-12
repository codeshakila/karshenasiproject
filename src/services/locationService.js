// src/services/locationService.js
const API_BASE_URL = 'http://127.0.0.1:8000';

class LocationService {
  // دریافت لیست لوکیشن‌ها با فیلترها
  async getRecreationalLocations(filters = {}) {
    try {
      const queryParams = new URLSearchParams(filters).toString();
      const user_type = localStorage.getItem('user_type');
      
      if (user_type !== "provideruser") {
        throw new Error("شما خدمات دهنده نیستید!");
      }

      const response = await fetch(
        `${API_BASE_URL}/location/locations/provider/?${queryParams}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('access_token')}`,
          },
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'خطا در دریافت اطلاعات');
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('خطا در دریافت لوکیشن‌ها:', error);
      throw error;
    }
  }
  async validateUser(){
    try {
      const accessToken = localStorage.getItem('access_token');
      if (!accessToken) {
        throw new Error('برای دسترسی به این بخش باید وارد شوید');
      }

      const response = await fetch(`${API_BASE_URL}/accounts/authenticate`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || data.detail || 'خطا در اعتبارسنجی کاربر');
      }

      return {
        isValid: true,
        data: data
      };
    } catch (error) {
      console.error('خطا در اعتبارسنجی:', error);
      throw error;
    }
  }
  // async validateProviderUser() {
  //   try {
  //     const accessToken = localStorage.getItem('access_token');
      
  //     if (!accessToken) {
  //       throw new Error('برای دسترسی به این بخش باید وارد شوید');
  //     }

  //     const response = await fetch(`${API_BASE_URL}/location/locations/create/`, {
  //       method: 'GET',
  //       headers: {
  //         'Authorization': `Bearer ${accessToken}`,
  //       },
  //     });

  //     const data = await response.json();

  //     if (!response.ok) {
  //       throw new Error(data.error || data.detail || 'خطا در اعتبارسنجی کاربر');
  //     }

  //     return {
  //       isValid: true,
  //       data: data
  //     };
  //   } catch (error) {
  //     console.error('خطا در اعتبارسنجی:', error);
  //     throw error;
  //   }
  // }

  // ایجاد لوکیشن جدید
  async createLocation(locationData) {
    try {
      const accessToken = localStorage.getItem('access_token');
      
      if (!accessToken) {
        throw new Error('برای ایجاد مکان باید وارد شوید');
      }

      const response = await fetch(`${API_BASE_URL}/location/locations/create/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`,
        },
        body: JSON.stringify(locationData),
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 403) {
          throw new Error('شما خدمات دهنده نیستید!');
        }
        throw new Error(data.error || data.detail || 'خطا در ایجاد مکان');
      }

      return data;
    } catch (error) {
      console.error('خطا در ایجاد مکان:', error);
      throw error;
    }
  }

  // async authLocation() {
  //   try {
  //     const accessToken = localStorage.getItem('access_token');
      
  //     if (!accessToken) {
  //       throw new Error('برای ایجاد مکان باید وارد شوید');
  //     }

  //     const response = await fetch(`${API_BASE_URL}/location/locations/provider`, {
  //       method: 'GET',
  //       headers: {
  //         'Content-Type': 'application/json',
  //         'Authorization': `Bearer ${accessToken}`,
  //       },
  //     });

  //     const data = await response.json();
  //     if (!response.ok) {
  //       return false;
  //     }
  //     return true;
  //   } catch (error) {
  //     console.error('خطا در ایجاد مکان:', error);
  //     throw error;
  //   }
  // }

  // به‌روزرسانی لوکیشن
  async updateLocation(id, locationData) {
    try {
      const accessToken = localStorage.getItem('access_token');
      
      if (!accessToken) {
        throw new Error('برای ویرایش مکان باید وارد شوید');
      }

      const response = await fetch(`${API_BASE_URL}/location/locations/${id}/`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`,
        },
        body: JSON.stringify(locationData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || data.detail || 'خطا در به‌روزرسانی مکان');
      }

      return data;
    } catch (error) {
      console.error('خطا در به‌روزرسانی مکان:', error);
      throw error;
    }
  }

  // حذف لوکیشن
  async deleteLocation(id) {
    try {
      const accessToken = localStorage.getItem('access_token');
      
      if (!accessToken) {
        throw new Error('برای حذف مکان باید وارد شوید');
      }

      const response = await fetch(`${API_BASE_URL}/location/locations/${id}/`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
        },
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || data.detail || 'خطا در حذف مکان');
      }

      return { message: 'مکان با موفقیت حذف شد' };
    } catch (error) {
      console.error('خطا در حذف مکان:', error);
      throw error;
    }
  }

  // جستجوی لوکیشن‌ها
  async searchLocations(query) {
    try {
      const response = await fetch(
        `${API_BASE_URL}/location/locations/?search=${encodeURIComponent(query)}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('access_token')}`,
          },
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'خطا در جستجو');
      }

      return await response.json();
    } catch (error) {
      console.error('خطا در جستجو:', error);
      throw error;
    }
  }

  // دریافت جزئیات یک لوکیشن
  async getLocationDetails(id) {
    try {
      const response = await fetch(`${API_BASE_URL}/location/locations/${id}/`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('access_token')}`,
        },
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'خطا در دریافت جزئیات');
      }

      return await response.json();
    } catch (error) {
      console.error('خطا در دریافت جزئیات:', error);
      throw error;
    }
  }

  // فیلتر و مرتب‌سازی لوکیشن‌ها
  async filterLocations(filters = {}) {
    try {
      const params = new URLSearchParams();
      
      if (filters.search) params.append('search', filters.search);
      if (filters.status) params.append('status', filters.status);
      if (filters.verified !== undefined) params.append('verified', filters.verified);
      if (filters.ordering) params.append('ordering', filters.ordering);

      const response = await fetch(
        `${API_BASE_URL}/location/locations/?${params.toString()}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('access_token')}`,
          },
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'خطا در فیلتر کردن');
      }

      return await response.json();
    } catch (error) {
      console.error('خطا در فیلتر کردن:', error);
      throw error;
    }
  }

  async getMyLocations(filters = {}) {
    try {
      const queryParams = new URLSearchParams(filters).toString();
      const response = await fetch(
        `${API_BASE_URL}/api/locations/my-locations/?${queryParams}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('access_token')}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error('خطا در دریافت مکان‌های شخصی');
      }

      return await response.json();
    } catch (error) {
      console.error('خطا در دریافت مکان‌های شخصی:', error);
      throw error;
    }
  }
}

export default new LocationService();
