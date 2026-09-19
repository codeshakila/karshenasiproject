// src/services/locationService.js
import apiRequest, { ApiError } from "./apiClient";

const toQueryString = (params = {}) => {
  if (typeof params === "string") {
    return params ? (params.startsWith("?") ? params : `?${params}`) : "";
  }

  if (params instanceof URLSearchParams) {
    const queryString = params.toString();
    return queryString ? `?${queryString}` : "";
  }

  const query = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      query.append(key, value);
    }
  });

  const queryString = query.toString();
  return queryString ? `?${queryString}` : "";
};

const asList = (data) => {
  const payload = data?.data ?? data;
  if (Array.isArray(payload)) return payload;
  return (
    payload?.results ||
    payload?.locations ||
    payload?.visited_locations ||
    payload?.favorites ||
    payload?.recommendations ||
    payload?.ratings ||
    []
  );
};

const getLikedMediaStorageKey = () => {
  if (typeof window === "undefined") return null;
  const userId = localStorage.getItem("user_id") || "current";
  return `liked_media_ids:${userId}`;
};

const getStoredLikedMediaIds = () => {
  const storageKey = getLikedMediaStorageKey();
  if (!storageKey) return new Set();

  try {
    const storedIds = JSON.parse(localStorage.getItem(storageKey) || "[]");
    return new Set(Array.isArray(storedIds) ? storedIds.map(String) : []);
  } catch (_) {
    return new Set();
  }
};

const storeMediaLikeState = (mediaId, isLiked) => {
  const storageKey = getLikedMediaStorageKey();
  if (!storageKey) return;

  try {
    const likedMediaIds = getStoredLikedMediaIds();
    const normalizedMediaId = String(mediaId);

    if (isLiked) {
      likedMediaIds.add(normalizedMediaId);
    } else {
      likedMediaIds.delete(normalizedMediaId);
    }

    localStorage.setItem(storageKey, JSON.stringify([...likedMediaIds]));
  } catch (_) {
    // The API like still succeeds even if browser storage is unavailable.
  }
};

class LocationService {
  // دریافت لیست لوکیشن‌ها با فیلترها
  async getRecreationalLocations(filters = {}) {
    const data = await apiRequest(`/locations/${toQueryString(filters)}`, {
      method: "GET",
    });
    return asList(data);
  }

  async getLocationTable() {
    const data = await apiRequest("/locations/", { method: "GET" });
    return asList(data);
  }

  async getProviderRankings() {
    const data = await apiRequest("/locations/ratings/", { method: "GET" });
    return asList(data);
  }

  async getAllLocation() {
    const data = await apiRequest("/locations/", { method: "GET" });
    const likedMediaIds = getStoredLikedMediaIds();

    return asList(data).map((location) => ({
      ...location,
      media: (location.media || []).map((media) => ({
        ...media,
        is_liked:
          typeof media.is_liked === "boolean"
            ? media.is_liked
            : likedMediaIds.has(String(media.id)),
      })),
    }));
  }

  async validateUser() {
    const data = await apiRequest("/profile/", { method: "GET" });
    return { isValid: true, data };
  }

  // ایجاد لوکیشن جدید
  async createLocation(locationData) {
    try {
      return await apiRequest("/locations/", {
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
    return apiRequest(`/locations/${id}/`, {
      method: "PUT",
      body: locationData,
    });
  }

  // حذف لوکیشن
  async deleteLocation(id) {
    await apiRequest(`/locations/${id}/`, { method: "DELETE" });
    return { message: "مکان با موفقیت حذف شد" };
  }

  // جستجوی لوکیشن‌ها
  async searchLocations(query) {
    const data = await apiRequest(
      `/locations/${toQueryString({ search: query })}`,
      { method: "GET" }
    );
    return asList(data);
  }

  // دریافت جزئیات یک لوکیشن
  async getLocationDetails(id, latitude, longitude) {
    return apiRequest(
      `/locations/${id}/${toQueryString({ latitude, longitude })}`,
      { method: "GET" }
    );
  }

  // فیلتر و مرتب‌سازی لوکیشن‌ها
  async filterLocations(filters = {}) {
    const data = await apiRequest(`/locations/${toQueryString(filters)}`, {
      method: "GET",
    });
    return asList(data);
  }

  async getMyLocations(filters = {}) {
    const data = await apiRequest(
      `/users/service-provider/locations/${toQueryString(filters)}`,
      { method: "GET" }
    );
    return asList(data);
  }

  // علاقه‌مندی‌های قدیمیِ مکان‌ها؛ علاقه‌مندی پست‌ها در getLikedMedia است.
  async getFavorites() {
    return this.getVisitedLocations();
  }

  /**
   * دریافت پست‌هایی که کاربر لایک کرده است.
   * بک‌اند وضعیت لایک هر مدیا را داخل پاسخ /locations/ با is_liked برمی‌گرداند.
   */
  async getLikedMedia() {
    const locations = await this.getAllLocation();

    return locations.flatMap((location) =>
      (location.media || [])
        .filter((media) => media.is_liked)
        .map((media) => ({
          id: media.id,
          type: media.type,
          url: media.url,
          image: media.thumbnail || (media.type === "image" ? media.url : null),
          locationId: location.id,
          name: location.name,
          address: location.address,
          latitude: location.latitude,
          longitude: location.longitude,
          category: location.category,
          satisfaction_rate: location.satisfaction_rate,
          likes: media.likes,
          views: media.views,
          favorited_at: media.uploaded_at,
        }))
    );
  }

  async toggleFavorite(locationId, isFavorite = false) {
    const data = await (isFavorite
      ? this.removeFromVisitedLocations(locationId)
      : this.addToVisitedLocations(locationId));

    return {
      ...(data || {}),
      is_favorite: !isFavorite,
    };
  }

  async isFavorite(locationId) {
    try {
      const locations = await this.getVisitedLocations();
      return locations.some(
        (location) =>
          String(location.id) === String(locationId) ||
          String(location.location_id) === String(locationId) ||
          String(location.location?.id) === String(locationId)
      );
    } catch (_) {
      return false;
    }
  }

  async getFavoritesStats() {
    const favorites = await this.getFavorites();
    return { total: favorites.length };
  }

  // دریافت تاریخچه بازدیدهای کاربر
  async getTravelHistory(params = {}) {
    const data = await apiRequest(
      `/users/visited-locations/${toQueryString(params)}`,
      { method: "GET" }
    );
    return asList(data);
  }

  async getTravelStats() {
    const travels = await this.getTravelHistory();
    return { total_visits: travels.length };
  }

  async increaseMediaView(mediaId) {
    return apiRequest(`/locations/media/${mediaId}/view/`, { method: "POST" });
  }

  async toggleLike(mediaId) {
    const result = await apiRequest(`/locations/media/${mediaId}/like/`, {
      method: "POST",
    });
    const likeResult = result?.data || result || {};

    storeMediaLikeState(mediaId, Boolean(likeResult.liked));
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("mediaLikeToggled", {
          detail: { mediaId, isLiked: Boolean(likeResult.liked) },
        })
      );
    }

    return likeResult;
  }

  async addToVisitedLocations(locationId) {
    return apiRequest(`/locations/${locationId}/visit/`, {
      method: "POST",
    });
  }

  async removeFromVisitedLocations(locationId) {
    return apiRequest(`/users/visited-locations/remove/${locationId}/`, {
      method: "POST",
    });
  }

  async recordLocationVisit(locationId) {
    return apiRequest(`/locations/${locationId}/visit/`, {
      method: "POST",
    });
  }

  async getVisitedLocations() {
    const data = await apiRequest("/users/visited-locations/", {
      method: "GET",
    });
    return asList(data);
  }

  async getVisitedLocationSummaries() {
    const data = await apiRequest("/locations/visited/", { method: "GET" });
    return asList(data);
  }

  async getEventOfVisitedLocations() {
    const data = await apiRequest("/event/", { method: "GET" });
    return asList(data);
  }

  async getSearchResult(userPrompt) {
    const data = await apiRequest("/recommendation/", {
      method: "POST",
      body: { user_prompt: String(userPrompt || "").trim() },
    });

    const payload = data?.data ?? data ?? {};
    return {
      ...payload,
      locations: Array.isArray(payload.locations) ? payload.locations : [],
      results: Array.isArray(payload.results) ? payload.results : asList(payload),
      final_recommendation: String(payload.final_recommendation || "").trim(),
    };
  }

  async createEvent(location, text) {
    return apiRequest("/event/", {
      method: "POST",
      body: { location, text },
    });
  }

  async addRateToLocation(locationId, rate) {
    return apiRequest("/rate/", {
      method: "POST",
      body: { location_id: locationId, rate: Number(rate) },
    });
  }

  async getRateOfLocationByUser(locationId) {
    const data = await apiRequest(
      `/rate/${toQueryString({
        location_id: locationId,
        user_rate: true,
      })}`,
      { method: "GET" }
    );

    if (Array.isArray(data)) return data[0] || { rate: null };
    return data?.data || data || { rate: null };
  }
}

export default new LocationService();
