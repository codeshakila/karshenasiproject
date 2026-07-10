// src/services/locationService.js
import apiRequest, { ApiError } from "./apiClient";

class LocationService {
  // دریافت لیست لوکیشن‌ها با فیلترها
  async getRecreationalLocations() {
    const userType = localStorage.getItem("user_type");
    if (userType !== "serviceprovider") {
      throw new ApiError("شما خدمات دهنده نیستید!", 403, null);
    }
    return apiRequest("/location/locations", { method: "GET" });
  }

  async getLocationTable() {
    return apiRequest("/home/locationTable/", { method: "GET" });
  }

  async getAllLocation() {
    return apiRequest("/home/locationTable/", { method: "GET" });
  }

  async validateUser() {
    const data = await apiRequest("/accounts/authenticate", { method: "GET" });
    return { isValid: true, data };
  }

  // ایجاد لوکیشن جدید
  async createLocation(locationData) {
    try {
      return await apiRequest("/location/locations/create/", {
        method: "POST",
        body: locationData,
      });
    } catch (error) {
      if (error instanceof ApiError && error.status === 403) {
        throw new ApiError("شما خدمات دهنده نیستید!", 403, error.data);
      }
      throw error;
    }
  }

  // به‌روزرسانی لوکیشن
  async updateLocation(id, locationData) {
    return apiRequest(`/location/locations/${id}/`, {
      method: "PUT",
      body: locationData,
    });
  }

  // حذف لوکیشن
  async deleteLocation(id) {
    await apiRequest(`/location/locations/${id}/`, { method: "DELETE" });
    return { message: "مکان با موفقیت حذف شد" };
  }

  // جستجوی لوکیشن‌ها
  async searchLocations(query) {
    return apiRequest(
      `/location/locations/?search=${encodeURIComponent(query)}`,
      { method: "GET" }
    );
  }

  // دریافت جزئیات یک لوکیشن
  async getLocationDetails(id, latitude, longitude) {
    return apiRequest(`/location/locations/${id}/`, {
      method: "POST",
      body: { latitude, longitude },
    });
  }

  // فیلتر و مرتب‌سازی لوکیشن‌ها
  async filterLocations(filters = {}) {
    const params = new URLSearchParams();
    if (filters.search) params.append("search", filters.search);
    if (filters.status) params.append("status", filters.status);
    if (filters.verified !== undefined)
      params.append("verified", filters.verified);
    if (filters.ordering) params.append("ordering", filters.ordering);

    return apiRequest(`/location/locations/?${params.toString()}`, {
      method: "GET",
    });
  }

  async getMyLocations(filters = {}) {
    const queryParams = new URLSearchParams(filters).toString();
    return apiRequest(`/api/locations/my-locations/?${queryParams}`, {
      method: "GET",
    });
  }

  /**
   * دریافت لیست مکان‌های محبوب کاربر
   */
  async getFavorites() {
    return apiRequest("/location/favorites/", { method: "GET" });
  }

  /**
   * اضافه یا حذف کردن مکان از علاقه‌مندی‌ها
   */
  async toggleFavorite(locationId) {
    return apiRequest(`/location/locations/${locationId}/toggle-favorite/`, {
      method: "POST",
    });
  }

  /**
   * بررسی اینکه آیا مکان در لیست علاقه‌مندی‌ها هست یا نه
   * این متد عمدا خطا throw نمی‌کنه چون فقط برای نشون دادن یک آیکون استفاده میشه
   */
  async isFavorite(locationId) {
    try {
      if (!localStorage.getItem("access_token")) return false;
      const data = await apiRequest(
        `/location/locations/${locationId}/is-favorite/`,
        { method: "GET" }
      );
      return data?.is_favorite || false;
    } catch (error) {
      return false;
    }
  }

  /**
   * دریافت آمار علاقه‌مندی‌های کاربر
   */
  async getFavoritesStats() {
    return apiRequest("/location/favorites/stats/", { method: "GET" });
  }

  /**
   * دریافت تاریخچه سفرهای کاربر
   */
  async getTravelHistory(params = {}) {
    const queryParams = new URLSearchParams(params).toString();
    return apiRequest(`/location/travels/history/?${queryParams}`, {
      method: "GET",
    });
  }

  /**
   * دریافت آمار کلی سفرهای کاربر
   */
  async getTravelStats() {
    return apiRequest("/location/travels/stats/", { method: "GET" });
  }

  /**
   * افزودن یادداشت به سفر
   */
  async addTravelNote(travelId, noteData) {
    return apiRequest(`/location/travels/${travelId}/`, {
      method: "PATCH",
      body: { notes: noteData.notes },
    });
  }

  /**
   * امتیازدهی به تجربه سفر
   */
  async rateTravelExperience(travelId, rating) {
    if (rating < 1 || rating > 5) {
      throw new ApiError("امتیاز باید بین ۱ تا ۵ باشد", null, null);
    }
    return apiRequest(`/location/travels/${travelId}/`, {
      method: "PATCH",
      body: { rating },
    });
  }

  /**
   * حذف سفر از تاریخچه
   */
  async deleteTravelHistory(travelId) {
    await apiRequest(`/location/travels/${travelId}/`, { method: "DELETE" });
    return { message: "سفر با موفقیت حذف شد" };
  }

  async increaseMediaView(mediaId) {
    return apiRequest(`/location/media/${mediaId}/view/`, { method: "POST" });
  }

  async toggleLike(mediaId) {
    return apiRequest(`/location/media/${mediaId}/like/`, { method: "POST" });
  }

  async addToVisitedLocations(locationId) {
    return apiRequest(`/location/locations/${locationId}/visit/`, {
      method: "POST",
    });
  }

  async getVisitedLocations() {
    return apiRequest("/location/locations/visited/", { method: "GET" });
  }

  async getEventOfVisitedLocations() {
    return apiRequest("/location/locations/event/", { method: "GET" });
  }

  async getSearchResult(query) {
    return apiRequest("/home/document/", {
      method: "POST",
      body: { query },
    });
  }

  async createEvent(location, text) {
    return apiRequest("/location/locations/createevent/", {
      method: "POST",
      body: { location, text },
    });
  }

  async addRateToLocation(locationId, rate) {
    return apiRequest("/location/locations/rate/", {
      method: "POST",
      body: { locationId, rate },
    });
  }

  async getRateOfLocationByUser(locationId) {
    return apiRequest("/home/rateoflocation/", {
      method: "POST",
      body: { location: locationId },
    });
  }
}

export default new LocationService();