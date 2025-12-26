// src/services/profileService.js

const API_BASE_URL = 'http://127.0.0.1:8000';

class ProfileService {
  // دریافت اطلاعات پروفایل
  async getProfile() {
    try {
      const accessToken = localStorage.getItem('access_token');

      if (!accessToken) {
        throw new Error('توکن احراز هویت یافت نشد');
      }

      const response = await fetch(`${API_BASE_URL}/accounts/profile`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'خطا در دریافت اطلاعات پروفایل');
      }

      return data;
    } catch (error) {
      throw error;
    }
  }

  // ویرایش اطلاعات پروفایل
  async updateProfile(profileData) {
    try {
      const accessToken = localStorage.getItem('access_token');

      if (!accessToken) {
        throw new Error('توکن احراز هویت یافت نشد');
      }

      const response = await fetch(`${API_BASE_URL}/accounts/profile`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(profileData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'خطا در ویرایش اطلاعات پروفایل');
      }

      return data;
    } catch (error) {
      throw error;
    }
  }

  // آپلود عکس پروفایل
  async uploadProfileImage(imageFile) {
    try {
      const accessToken = localStorage.getItem('access_token');

      if (!accessToken) {
        throw new Error('توکن احراز هویت یافت نشد');
      }

      const formData = new FormData();
      formData.append('profile_image', imageFile);

      const response = await fetch(`${API_BASE_URL}/accounts/upload-profile-image/`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
        },
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'خطا در آپلود تصویر پروفایل');
      }

      return data;
    } catch (error) {
      throw error;
    }
  }
}

const profileService = new ProfileService();
export default profileService;