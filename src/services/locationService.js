// src/services/locationService.js
const API_BASE_URL = 'http://127.0.0.1:8000';

class LocationService {
  // دریافت لیست لوکیشن‌ها با فیلترها
  async getRecreationalLocations() {
    try {
      const user_type = localStorage.getItem('user_type');
      if (user_type !== "serviceprovider") {
        throw new Error("شما خدمات دهنده نیستید!");
      }
      const response = await fetch(
        `${API_BASE_URL}/location/locations`,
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
  async getLocationTable() {
  try {
    const accessToken = localStorage.getItem('access_token');
    if (!accessToken) {
      throw new Error('برای دسترسی باید وارد شوید');
    }

    const response = await fetch(`${API_BASE_URL}/home/locationTable/`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'خطا در دریافت اطلاعات');
    }

    return data;
  } catch (error) {
    throw error;
  }
}
async getAllLocation() {
  try {
    const accessToken = localStorage.getItem('access_token');

    if (!accessToken) {
      throw new Error('برای مشاهده محتوا باید وارد شوید');
    }

    const response = await fetch(`${API_BASE_URL}/home/locationTable/`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'خطا در دریافت لوکیشن‌ها');
    }

    return data;

  } catch (error) {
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
  async getLocationDetails(id , latitude , longitude) {
    try {
      const response = await fetch(`${API_BASE_URL}/location/locations/${id}/`, {
        method : "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem('access_token')}`,
        },
        body: JSON.stringify({ latitude: latitude,
                                longitude : longitude
         }),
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



  /**
   * دریافت لیست مکان‌های محبوب کاربر
   */
  async getFavorites() {
    try {
      const accessToken = localStorage.getItem('access_token');
      
      if (!accessToken) {
        throw new Error('لطفا ابتدا وارد شوید');
      }

      const response = await fetch(`${API_BASE_URL}/location/favorites/`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        if (response.status === 401) {
          throw new Error('توکن منقضی شده است. لطفا دوباره وارد شوید');
        }
        throw new Error('خطا در دریافت لیست علاقه‌مندی‌ها');
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching favorites:', error);
      throw error;
    }
  }

  /**
   * اضافه یا حذف کردن مکان از علاقه‌مندی‌ها
   * @param {number} locationId - شناسه مکان
   * @returns {Promise} - نتیجه عملیات
   */
  async toggleFavorite(locationId) {
    try {
      const accessToken = localStorage.getItem('access_token');
      
      if (!accessToken) {
        throw new Error('لطفا ابتدا وارد شوید');
      }

      const response = await fetch(
        `${API_BASE_URL}/location/locations/${locationId}/toggle-favorite/`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
          },
        }
      );

      if (!response.ok) {
        if (response.status === 401) {
          throw new Error('توکن منقضی شده است. لطفا دوباره وارد شوید');
        }
        throw new Error('خطا در تغییر وضعیت علاقه‌مندی');
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error toggling favorite:', error);
      throw error;
    }
  }

  /**
   * بررسی اینکه آیا مکان در لیست علاقه‌مندی‌ها هست یا نه
   * @param {number} locationId - شناسه مکان
   * @returns {Promise<boolean>}
   */
  async isFavorite(locationId) {
    try {
      const accessToken = localStorage.getItem('access_token');
      
      if (!accessToken) {
        return false;
      }

      const response = await fetch(
        `${API_BASE_URL}/location/locations/${locationId}/is-favorite/`,
        {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
          },
        }
      );

      if (!response.ok) {
        return false;
      }

      const data = await response.json();
      return data.is_favorite || false;
    } catch (error) {
      console.error('Error checking favorite status:', error);
      return false;
    }
  }

  /**
   * دریافت آمار علاقه‌مندی‌های کاربر
   */
  async getFavoritesStats() {
    try {
      const accessToken = localStorage.getItem('access_token');
      
      if (!accessToken) {
        throw new Error('لطفا ابتدا وارد شوید');
      }

      const response = await fetch(`${API_BASE_URL}/location/favorites/stats/`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error('خطا در دریافت آمار');
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching favorites stats:', error);
      throw error;
    }
  }


  /**
   * دریافت تاریخچه سفرهای کاربر
   */
  async getTravelHistory(params = {}) {
    try {
      const accessToken = localStorage.getItem('access_token');
      
      if (!accessToken) {
        throw new Error('لطفا ابتدا وارد شوید');
      }

      const queryParams = new URLSearchParams(params).toString();
      const response = await fetch(
        `${API_BASE_URL}/location/travels/history/?${queryParams}`,
        {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
          },
        }
      );

      if (!response.ok) {
        if (response.status === 401) {
          throw new Error('توکن منقضی شده است. لطفا دوباره وارد شوید');
        }
        throw new Error('خطا در دریافت تاریخچه سفرها');
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching travel history:', error);
      throw error;
    }
  }

  /**
   * دریافت آمار کلی سفرهای کاربر
   */
  async getTravelStats() {
    try {
      const accessToken = localStorage.getItem('access_token');
      
      if (!accessToken) {
        throw new Error('لطفا ابتدا وارد شوید');
      }

      const response = await fetch(
        `${API_BASE_URL}/location/travels/stats/`,
        {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
          },
        }
      );

      if (!response.ok) {
        if (response.status === 401) {
          throw new Error('توکن منقضی شده است. لطفا دوباره وارد شوید');
        }
        throw new Error('خطا در دریافت آمار سفرها');
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching travel stats:', error);
      throw error;
    }
  }

  /**
   * افزودن یادداشت به سفر
   * @param {number} travelId - شناسه سفر
   * @param {object} noteData - اطلاعات یادداشت
   */
  async addTravelNote(travelId, noteData) {
    try {
      const accessToken = localStorage.getItem('access_token');
      
      if (!accessToken) {
        throw new Error('لطفا ابتدا وارد شوید');
      }

      const response = await fetch(
        `${API_BASE_URL}/location/travels/${travelId}/`,
        {
          method: 'PATCH',
          headers: {
            'Authorization': `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ notes: noteData.notes }),
        }
      );

      if (!response.ok) {
        if (response.status === 401) {
          throw new Error('توکن منقضی شده است. لطفا دوباره وارد شوید');
        }
        throw new Error('خطا در افزودن یادداشت');
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error adding travel note:', error);
      throw error;
    }
  }

  /**
   * امتیازدهی به تجربه سفر
   * @param {number} travelId - شناسه سفر
   * @param {number} rating - امتیاز (1-5)
   */
  async rateTravelExperience(travelId, rating) {
    try {
      const accessToken = localStorage.getItem('access_token');
      
      if (!accessToken) {
        throw new Error('لطفا ابتدا وارد شوید');
      }

      if (rating < 1 || rating > 5) {
        throw new Error('امتیاز باید بین 1 تا 5 باشد');
      }

      const response = await fetch(
        `${API_BASE_URL}/location/travels/${travelId}/`,
        {
          method: 'PATCH',
          headers: {
            'Authorization': `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ rating: rating }),
        }
      );

      if (!response.ok) {
        if (response.status === 401) {
          throw new Error('توکن منقضی شده است. لطفا دوباره وارد شوید');
        }
        throw new Error('خطا در ثبت امتیاز');
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error rating travel experience:', error);
      throw error;
    }
  }

  /**
   * حذف سفر از تاریخچه
   * @param {number} travelId - شناسه سفر
   */
  async deleteTravelHistory(travelId) {
    try {
      const accessToken = localStorage.getItem('access_token');
      
      if (!accessToken) {
        throw new Error('لطفا ابتدا وارد شوید');
      }

      const response = await fetch(
        `${API_BASE_URL}/location/travels/${travelId}/`,
        {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${accessToken}`,
          },
        }
      );

      if (!response.ok) {
        if (response.status === 401) {
          throw new Error('توکن منقضی شده است. لطفا دوباره وارد شوید');
        }
        throw new Error('خطا در حذف سفر');
      }

      return { message: 'سفر با موفقیت حذف شد' };
    } catch (error) {
      console.error('Error deleting travel history:', error);
      throw error;
    }
  }
async increaseMediaView(mediaId) {
  try {
      const accessToken = localStorage.getItem('access_token');
      
      if (!accessToken) {
        throw new Error('لطفا ابتدا وارد شوید');
      }

      const response = await fetch(
        `${API_BASE_URL}/location/media/${mediaId}/view/`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${accessToken}`,
          },
        }
      );

      if (!response.ok) {
        if (response.status === 401) {
          throw new Error('توکن منقضی شده است. لطفا دوباره وارد شوید');
        }
        throw new Error('خطا در مشاهده');
      }
      const data = await response.json();
      console.log(data)
      return data;
    } catch (error) {
      console.error('Error deleting travel history:', error);
      throw error;
    }
}


async toggleLike(mediaId) {
  try {
      const accessToken = localStorage.getItem('access_token');
      
      if (!accessToken) {
        throw new Error('لطفا ابتدا وارد شوید');
      }

      const response = await fetch(
        `${API_BASE_URL}/location/media/${mediaId}/like/`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${accessToken}`,
          },
        }
      );

      if (!response.ok) {
        if (response.status === 401) {
          throw new Error('توکن منقضی شده است. لطفا دوباره وارد شوید');
        }
        throw new Error('خطا در حذف لایک');
      }
      const data = await response.json();

      return data;
    } catch (error) {
      console.error('Error deleting travel history:', error);
      throw error;
    }
}

async addToVisitedLocations(locationId) {
  const accessToken = localStorage.getItem('access_token');
      
      if (!accessToken) {
        throw new Error('لطفا ابتدا وارد شوید');
      }
  const response = await fetch(
        `${API_BASE_URL}/location/locations/${locationId}/visit/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${accessToken}`,
    },
  });
  if (!response.ok) {
    throw new Error('خطا در ثبت بازدید مکان');
  }
  return response.json();
};




async getVisitedLocations(){
  const accessToken = localStorage.getItem('access_token');
  if (!accessToken) {
    throw new Error('لطفا ابتدا وارد شوید');
  }
  const response = await fetch(
        `${API_BASE_URL}/location/locations/visited/`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${accessToken}`,
    },
  });
  if (!response.ok) {
    throw new Error('خطا در دریافت مکان‌های بازدید شده');
  }
  return response.json();
};

async getEventOfVisitedLocations(){
  const accessToken = localStorage.getItem('access_token');
  if (!accessToken) {
    throw new Error('لطفا ابتدا وارد شوید');
  }
  const response = await fetch(`${API_BASE_URL}/location/locations/event/`, {
      method: "GET",
          headers: {
            "Content-Type": "application/json",
            // If using JWT auth:
            Authorization: `Bearer ${accessToken}`,

          },
        }
      );
  if (!response.ok) {
    throw new Error('خطا در دریافت مکان‌های بازدید شده');
  }
  return response.json();
};

async getSearchResult(query) {
    const accessToken = localStorage.getItem("access_token");
    if (!accessToken) {
      throw new Error("لطفا ابتدا وارد شوید");
    }

    const response = await fetch(`${API_BASE_URL}/home/document/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify({ query }),
    });

    if (!response.ok) {
      throw new Error("خطا در دریافت مکان‌ها");
    }

    return response.json(); // returns array of locations
  }

async createEvent(location , text){
  const accessToken = localStorage.getItem("access_token");
    if (!accessToken) {
      throw new Error("لطفا ابتدا وارد شوید");
    }
  const response = await fetch(`${API_BASE_URL}/location/locations/createevent/`, {
      method: "POST",
          headers: {
            "Content-Type": "application/json",
            // If using JWT auth:
            Authorization: `Bearer ${accessToken}`,

          },
          body : JSON.stringify({location , text})
        }
      );
    if (!response.ok) {
      throw new Error("خطا در دریافت مکان‌ها");
    }

    return response.json();
}

async addRateToLocation(locationId , rate){
    const accessToken = localStorage.getItem("access_token");
    if (!accessToken) {
      throw new Error("لطفا ابتدا وارد شوید");
    }
    const response = await fetch(`${API_BASE_URL}/location/locations/rate/`, {
      method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`,

          },
          body : JSON.stringify({locationId , rate})
        }
      );
    if (!response.ok) {
      throw new Error("خطا در ثبت امتیاز");
    }

    return response.json();    
}

async getRateOfLocationByUser(locationId){
    const accessToken = localStorage.getItem("access_token");
    if (!accessToken) {
      throw new Error("لطفا ابتدا وارد شوید");
    }
    const response = await fetch(`${API_BASE_URL}/home/rateoflocation/`, {
      method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${accessToken}`,

          },
          body : JSON.stringify({"location" : locationId})
        }
      );
    if (!response.ok) {
      throw new Error("خطا در ثبت امتیاز");
    }

    return response.json();    
}


}





export default new LocationService();
