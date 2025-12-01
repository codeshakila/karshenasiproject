// src/services/authService.js

const API_BASE_URL = 'http://127.0.0.1:8000';

class AuthService {
  // ========================================
  // 🔐 احراز هویت اولیه
  // ========================================
  
  // async register(userData) {
  //   try {
  //     const response = await fetch(`${API_BASE_URL}/accounts/register`, {
  //       method: 'POST',
  //       headers: {
  //         'Content-Type': 'application/json',
  //       },
  //       body: JSON.stringify(userData),
  //     });

  //     const data = await response.json();

  //     if (!response.ok) {
  //       throw new Error(data.error || 'خطا در ثبت نام');
  //     }

  //     return data;
  //   } catch (error) {
  //     throw error;
  //   }
  // }

  // async login(credentials) {
  //   try {
  //     const response = await fetch(`${API_BASE_URL}/accounts/login`, {
  //       method: 'POST',
  //       headers: {
  //         'Content-Type': 'application/json',
  //       },
  //       body: JSON.stringify(credentials),
  //     });

  //     const data = await response.json();

  //     if (!response.ok) {
  //       throw new Error(data.error || 'خطا در ورود');
  //     }

  //     return data;
  //   } catch (error) {
  //     throw error;
  //   }
  // }


   async register(userData) {
    try {
      const response = await fetch(`${API_BASE_URL}/accounts/${userData.user_type}/register?type=${userData.user_type}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: userData.username,
          email: userData.email,
          password: userData.password,
          user_type: userData.user_type || 'customer' // ارسال نوع کاربر
        }),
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
      const response = await fetch(`${API_BASE_URL}/accounts/${credentials.user_type}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: credentials.username,
          password: credentials.password,
          user_type: credentials.user_type || 'customer' // ارسال نوع کاربر
        }),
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

    const response = await fetch(`${API_BASE_URL}/accounts/logout/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${accessToken}`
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

  // ========================================
  // 🔓 فراموشی رمز (بدون JWT - کاربر لاگین نیست)
  // ========================================

  // مرحله 1: ارسال کد بازیابی به ایمیل/موبایل
  async sendForgotPasswordCode(username) {
    try {
      const response = await fetch(`${API_BASE_URL}/accounts/forget-password/`, {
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

  // مرحله 2: تغییر رمز با کد بازیابی
  async resetPasswordWithCode(username, code, newPassword) {
    try {
      const response = await fetch(`${API_BASE_URL}/accounts/forget-password/`, {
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

  // ========================================
  // 🔒 تغییر رمز (با JWT - کاربر لاگین است)
  // ========================================

  // مرحله 1: بررسی رمز قدیمی
  async verifyOldPassword(username, oldPassword) {
    try {
      const accessToken = localStorage.getItem('access_token');

      if (!accessToken) {
        throw new Error('توکن احراز هویت یافت نشد. لطفا وارد شوید.');
      }

      const response = await fetch(
        `${API_BASE_URL}/accounts/reset-password?username=${encodeURIComponent(username)}&old_password=${encodeURIComponent(oldPassword)}`,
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
        throw new Error(data.error || 'رمز عبور فعلی اشتباه است');
      }

      return data;
    } catch (error) {
      throw error;
    }
  }

  // مرحله 2: تغییر رمز با رمز قدیمی
  async changePassword(username, newPassword) {
    try {
      const response = await fetch(`${API_BASE_URL}/accounts/reset-password/`, {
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

  // ========================================
  // 📧 فعال‌سازی حساب
  // ========================================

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

  // ========================================
  // 📷 آپلود تصویر پروفایل
  // ========================================

  async uploadProfileImage(imageFile) {
    try {
      const accessToken = localStorage.getItem('access_token');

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
        throw new Error(data.error || 'خطا در آپلود تصویر');
      }

      return data;
    } catch (error) {
      throw error;
    }
  }



  // در انتهای کلاس AuthService در فایل src/services/authService.js

// ========================================
// 👤 پروفایل کاربری
// ========================================

async getProfile() {
  try {
    const accessToken = localStorage.getItem('access_token');

    if (!accessToken) {
      throw new Error('توکن احراز هویت یافت نشد. لطفا وارد شوید.');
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

async updateProfile(profileData) {
  try {
    const accessToken = localStorage.getItem('access_token');

    if (!accessToken) {
      throw new Error('توکن احراز هویت یافت نشد. لطفا وارد شوید.');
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
      throw new Error(data.error || 'خطا در به‌روزرسانی پروفایل');
    }

    return data;
  } catch (error) {
    throw error;
  }
}




  // ========================================
  // 🛠 توابع کمکی
  // ========================================

  getAuthHeader() {
    const token = localStorage.getItem('access_token');
    return token ? { Authorization: `Bearer ${token}` } : {};
  }

  isAuthenticated() {
    return !!localStorage.getItem('access_token');
  }
}

export default new AuthService();
