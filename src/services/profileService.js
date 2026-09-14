// src/services/profileService.js
import apiRequest from "./apiClient";

class ProfileService {
  // دریافت اطلاعات پروفایل
  async getProfile() {
    return apiRequest("/profile/", { method: "GET" });
  }

  // ویرایش اطلاعات پروفایل
  async updateProfile(profileData) {
    return apiRequest("/profile/update/", {
      method: "PUT",
      body: profileData,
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
