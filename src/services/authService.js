// src/services/authService.js
const API_BASE_URL = 'http://127.0.0.1:8000';

class AuthService {
  async register(userData) {
    try {
      const response = await fetch(`${API_BASE_URL}/account/register/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'خطا در ثبت نام');
      }

      return data;
    } catch (error) {
      throw error;
    }
  }

  async login(credentials) {
    try {
      const response = await fetch(`${API_BASE_URL}/account/login/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(credentials),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'خطا در ورود');
      }

      return data;
    } catch (error) {
      throw error;
    }
  }

  async logout() {
    try {
      const accessToken = localStorage.getItem('access_token');
      const refreshToken = localStorage.getItem('refresh_token');

      if (!refreshToken) {
        throw new Error('توکن یافت نشد');
      }

      const response = await fetch(`${API_BASE_URL}/account/logout/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          refresh: refreshToken,
          access: accessToken,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'خطا در خروج');
      }

      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      localStorage.removeItem('user_id');

      return data;
    } catch (error) {
      throw error;
    }
  }

  async verifyOldPassword(username, oldPassword) {
    try {
      const accessToken = localStorage.getItem('access_token');

      const response = await fetch(
        `${API_BASE_URL}/account/reset-password/?username=${encodeURIComponent(username)}&old_password=${encodeURIComponent(oldPassword)}`,
        {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'احراز هویت ناموفق');
      }

      return data;
    } catch (error) {
      throw error;
    }
  }

  async resetPassword(username, newPassword) {
    try {
      const response = await fetch(`${API_BASE_URL}/account/reset-password/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: username,
          new_password: newPassword,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'خطا در تغییر رمز عبور');
      }

      return data;
    } catch (error) {
      throw error;
    }
  }

  async activateAccount(code) {
    try {
      const response = await fetch(`${API_BASE_URL}/account/activate-email/${code}/`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || 'خطا در فعال‌سازی حساب');
      }

      return data;
    } catch (error) {
      throw error;
    }
  }

  async uploadProfileImage(imageFile) {
    try {
      const accessToken = localStorage.getItem('access_token');

      const formData = new FormData();
      formData.append('profile_image', imageFile);

      const response = await fetch(`${API_BASE_URL}/account/upload-profile-image/`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${accessToken}`,
        },
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'خطا در آپلود تصویر');
      }

      return data;
    } catch (error) {
      throw error;
    }
  }

  getAuthHeader() {
    const token = localStorage.getItem('access_token');
    return token ? { Authorization: `Bearer ${token}` } : {};
  }

  isAuthenticated() {
    return !!localStorage.getItem('access_token');
  }
}

export default new AuthService();
