// src/services/authService.js
import apiRequest, { ApiError } from "./apiClient";

export const normalizeUserType = (userType) => {
  const normalized = String(userType || "normal").toLowerCase();
  return ["provider", "serviceprovider", "service-provider"].includes(normalized)
    ? "provider"
    : "normal";
};

export const toUiUserType = (userType) =>
  normalizeUserType(userType) === "provider"
    ? "serviceprovider"
    : "serviceuser";

class AuthService {
  // ========================================
  // 🔐 احراز هویت اولیه
  // ========================================

  async register(userData) {
    return apiRequest("/accounts/register/", {
      method: "POST",
      auth: false,
      body: {
        username: String(userData.username || "").trim(),
        email: String(userData.email || "").trim(),
        password: userData.password,
        user_type: normalizeUserType(userData.user_type),
        phone_number: String(userData.phone_number || "").trim(),
      },
    });
  }

  async login(credentials) {
    const response = await apiRequest("/accounts/login/", {
      method: "POST",
      auth: false,
      body: {
        username: String(credentials.username || "").trim(),
        password: credentials.password,
        user_type: normalizeUserType(credentials.user_type),
      },
    });

    // The backend wraps successful responses in `data` and names the JWT
    // fields access_token/refresh_token. Keep a small compatibility layer so
    // the rest of the frontend can use one consistent shape.
    const data = response?.data || response || {};
    return {
      ...data,
      access: data.access || data.access_token,
      refresh: data.refresh || data.refresh_token,
    };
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

  async sendForgotPasswordCode(username, email) {
    return apiRequest("/accounts/forget-password/", {
      method: "POST",
      auth: false,
      body: {
        username: String(username || "").trim(),
        email: String(email || "").trim(),
      },
    });
  }

  async resetPasswordWithCode(username, code, newPassword) {
    return apiRequest("/accounts/reset-password/", {
      method: "POST",
      auth: false,
      body: {
        username: String(username || "").trim(),
        reset_code: String(code || "").trim(),
        new_password: newPassword,
      },
    });
  }

  // ========================================
  // 🔒 تغییر رمز (با JWT - کاربر لاگین است)
  // ========================================

  async verifyOldPassword(username, oldPassword) {
    return apiRequest(
      `/accounts/reset-password/?username=${encodeURIComponent(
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
    return apiRequest(`/accounts/activate/${encodeURIComponent(code)}/`, {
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
    return apiRequest("/profile/update/", {
      method: "POST",
      formData,
    });
  }

  // ========================================
  // 👤 پروفایل کاربری
  // ========================================

  async getProfile() {
    return apiRequest("/profile/", { method: "GET" });
  }

  async updateProfile(profileData) {
    return apiRequest("/profile/update/", {
      method: "PUT",
      body: {
        first_name: profileData.first_name || "",
        last_name: profileData.last_name || "",
        email: profileData.email || "",
        phone_number: profileData.phone_number || profileData.phone || "",
        service_name: profileData.service_name || profileData.business_name || "",
        description: profileData.description || profileData.business_description || "",
      },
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
