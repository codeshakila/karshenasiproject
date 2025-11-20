// src/services/authService.js

const API_BASE_URL = 'http://127.0.0.1:8000';

class AuthService {
  async register(userData) {
    try {
      const response = await fetch(`${API_BASE_URL}/accounts/register`, {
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
      const response = await fetch(`${API_BASE_URL}/accounts/login`, {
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

      const response = await fetch(`${API_BASE_URL}/accounts/logout`, {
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

  // ✅ مرحله 1: درخواست کد بازیابی
  async requestPasswordReset(username) {
    try {
      const response = await fetch(`${API_BASE_URL}/accounts/forget-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'خطا در ارسال کد بازیابی');
      }

      return data; // { message: '...', code: '123456' }
    } catch (error) {
      throw error;
    }
  }

  // ✅ مرحله 2: تغییر رمز با کد
  async resetPasswordWithCode(username, code, newPassword) {
    try {
      const response = await fetch(`${API_BASE_URL}/accounts/forget-password`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: username,
          code: code,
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

  // ❌ حذف شد - جایگزین با requestPasswordReset + resetPasswordWithCode
  // async verifyOldPassword() {}
  // async resetPassword() {}

  async activateAccount(code) {
    try {
      const response = await fetch(`${API_BASE_URL}/accounts/activate-email/${code}`, {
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

      const response = await fetch(`${API_BASE_URL}/accounts/upload-profile-image`, {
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

  // ✅ درست (بدون slash انتهایی)
async sendForgotPasswordCode(username) {
  const response = await fetch(`${API_BASE_URL}/accounts/forget-password`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username }),
  });
  
  const data = await response.json();
  
  // اگه status OK نبود، خطا بده
  if (!response.ok) {
    throw new Error(data.error || data.message || 'خطا در ارسال کد');
  }
  
  return data;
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
