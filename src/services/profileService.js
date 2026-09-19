// src/services/profileService.js
import apiRequest from "./apiClient";

class ProfileService {
  // دریافت اطلاعات پروفایل
  async getProfile() {
    const response = await apiRequest("/profile/", { method: "GET" });
    return response?.data ?? response;
  }

  // ویرایش اطلاعات پروفایل
  async updateProfile(profileData) {
    return apiRequest("/profile/update/", {
      method: "PUT",
      body: {
        first_name: profileData.first_name || "",
        last_name: profileData.last_name || "",
        email: profileData.email || "",
        phone_number: profileData.phone_number || "",
      },
    });
  }

  // آپلود عکس پروفایل
  async uploadProfileImage(imageFile) {
    const formData = new FormData();
    formData.append("profile_image", imageFile);
    return apiRequest("/profile/update/", {
      method: "POST",
      formData,
    });
  }
}

export default new ProfileService();
