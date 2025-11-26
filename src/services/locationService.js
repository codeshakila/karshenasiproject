// src/services/locationService.js
const API_BASE_URL = 'http://127.0.0.1:8000';

class LocationService {
  // دریافت لیست لوکیشن‌ها با فیلترها
  async getRecreationalLocations(filters = {}) {
    try {
      const queryParams = new URLSearchParams(filters).toString();
      const response = await fetch(
        `${API_BASE_URL}/location/locations/?${queryParams}`,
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
  

  // ایجاد لوکیشن جدید
  async createLocation(locationData) {
    try {
      const accessToken = localStorage.getItem('access_token');
      
      if (!accessToken) {
        throw new Error('برای ایجاد مکان باید وارد شوید');
      }

      const response = await fetch(`${API_BASE_URL}/location/locations/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`,
        },
        body: JSON.stringify(locationData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || data.detail || 'خطا در ایجاد مکان');
      }

      return data;
    } catch (error) {
      console.error('خطا در ایجاد مکان:', error);
      throw error;
    }
  }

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
      
      // اضافه کردن فیلترها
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


  // اضافه کردن به locationService.js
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


async updateLocation(id, locationData) {
  try {
    const response = await fetch(`${API_BASE_URL}/location/locations/${id}/`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${localStorage.getItem('access_token')}`,
      },
      body: JSON.stringify(locationData),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'خطا در به‌روزرسانی مکان');
    }

    return await response.json();
  } catch (error) {
    console.error('خطا در به‌روزرسانی مکان:', error);
    throw error;
  }
}




}

export default new LocationService();
