// src/services/authService.js
import apiRequest, { ApiError } from "./apiClient";

class AuthService {
  // ========================================
  // 🔐 احراز هویت اولیه
  // ========================================

  async register(userData) {
    return apiRequest(
      `/accounts/${userData.user_type}/register?type=${userData.user_type}`,
      {
        method: "POST",
        auth: false,
        body: {
          username: userData.username,
          email: userData.email,
          password: userData.password,
          user_type: userData.user_type || "customer",
        },
      }
    );
  }

  async login(credentials) {
    return apiRequest(`/accounts/${credentials.user_type}/login`, {
      method: "POST",
      auth: false,
      body: {
        username: credentials.username,
        password: credentials.password,
        user_type: credentials.user_type || "customer",
      },
    });
  }

  async logout() {
    const refreshToken = localStorage.getItem("refresh_token");
    const accessToken = localStorage.getItem("access_token");

    if (!refreshToken) {
      throw new ApiError("توکن یافت نشد", 401, null);
    }

    try {
      const data = await apiRequest("/accounts/logout/", {
        method: "POST",
        body: { refresh: refreshToken, access: accessToken },
      });
      return data;
    } finally {
      // حتی اگه درخواست خروج به هر دلیلی خطا بده، نشست محلی رو پاک می‌کنیم
      // تا کاربر لاجیکالی از حالت لاگین خارج بمونه
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");
      localStorage.removeItem("user_id");
      localStorage.removeItem("user_type");
    }
  }

  // ========================================
  // 🔓 فراموشی رمز (بدون JWT - کاربر لاگین نیست)
  // ========================================

  async sendForgotPasswordCode(username) {
    return apiRequest("/accounts/forget-password/", {
      method: "POST",
      auth: false,
      body: { username },
    });
  }

  async resetPasswordWithCode(username, code, newPassword) {
    return apiRequest("/accounts/forget-password/", {
      method: "PUT",
      auth: false,
      body: { username, code, new_password: newPassword },
    });
  }

  // ========================================
  // 🔒 تغییر رمز (با JWT - کاربر لاگین است)
  // ========================================

  async verifyOldPassword(username, oldPassword) {
    return apiRequest(
      `/accounts/reset-password?username=${encodeURIComponent(
        username
      )}&old_password=${encodeURIComponent(oldPassword)}`,
      { method: "GET" }
    );
  }

  async changePassword(username, newPassword) {
    return apiRequest("/accounts/reset-password/", {
      method: "POST",
      auth: false,
      body: { username, new_password: newPassword },
    });
  }

  // ========================================
  // 📧 فعال‌سازی حساب
  // ========================================

  async activateAccount(code) {
    return apiRequest(`/accounts/activate-email/${code}`, {
      method: "GET",
      auth: false,
    });
  }

  // ========================================
  // 📷 آپلود تصویر پروفایل
  // ========================================

  async uploadProfileImage(imageFile) {
    const formData = new FormData();
    formData.append("profile_image", imageFile);
    return apiRequest("/accounts/upload-profile-image/", {
      method: "POST",
      formData,
    });
  }

  // ========================================
  // 👤 پروفایل کاربری
  // ========================================

  async getProfile() {
    return apiRequest("/accounts/profile", { method: "GET" });
  }

  async updateProfile(profileData) {
    return apiRequest("/accounts/profile", {
      method: "PUT",
      body: profileData,
    });
  }

  // ========================================
  // 🛠 توابع کمکی
  // ========================================

  getAuthHeader() {
    const token = localStorage.getItem("access_token");
    return token ? { Authorization: `Bearer ${token}` } : {};
  }

  isAuthenticated() {
    return !!localStorage.getItem("access_token");
  }
}

export default new AuthService();