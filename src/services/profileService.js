// src/services/profileService.js
import apiRequest from "./apiClient";

class ProfileService {
  // دریافت اطلاعات پروفایل
  async getProfile() {
    return apiRequest("/accounts/profile", { method: "GET" });
  }

  // ویرایش اطلاعات پروفایل
  async updateProfile(profileData) {
    return apiRequest("/accounts/profile", {
      method: "PUT",
      body: profileData,
    });
  }

  // آپلود عکس پروفایل
  async uploadProfileImage(imageFile) {
    const formData = new FormData();
    formData.append("profile_image", imageFile);
    return apiRequest("/accounts/upload-profile-image", {
      method: "POST",
      formData,
    });
  }
}

export default new ProfileService();