// src/services/apiClient.js
// نقطه‌ی مرکزی همه‌ی درخواست‌های شبکه.
// هدف: یکسان‌سازی مدیریت خطا (قطعی شبکه، ۴۰۱/۴۰۳/۴۰۴/۵xx) برای تمام سرویس‌ها.

export const API_BASE_URL = "http://127.0.0.1:8000";

// خطای سفارشی که همیشه پیام قابل‌نمایش به کاربر + کد وضعیت HTTP رو همراه خودش داره
export class ApiError extends Error {
  constructor(message, status = null, data = null) {
    super(message);
    this.name = "ApiError";
    this.status = status; // null یعنی خطای شبکه (سرور اصلا جواب نداده)
    this.data = data; // بدنه‌ی خام پاسخ سرور (در صورت وجود)
  }
}

/**
 * @param {string} path - مسیر نسبی API، مثل '/accounts/profile'
 * @param {object} options
 * @param {'GET'|'POST'|'PUT'|'PATCH'|'DELETE'} [options.method]
 * @param {object} [options.body] - برای JSON بدنه‌ها (خودکار stringify میشه)
 * @param {FormData} [options.formData] - برای آپلود فایل، به‌جای body
 * @param {boolean} [options.auth=true] - اگه true باشه هدر Authorization اضافه میشه
 * @param {boolean} [options.requireAuth=true] - اگه true باشه و توکن نباشه، بدون تماس با سرور خطا میده
 */
export async function apiRequest(
  path,
  { method = "GET", body, formData, auth = true, requireAuth = false, headers = {} } = {}
) {
  const finalHeaders = { ...headers };
  let requestBody;

  if (formData) {
    requestBody = formData; // مرورگر خودش Content-Type مالتی‌پارت رو ست می‌کنه
  } else if (body !== undefined) {
    finalHeaders["Content-Type"] = "application/json";
    requestBody = JSON.stringify(body);
  }

  if (auth) {
    const token = localStorage.getItem("access_token");
    if (!token) {
      if (requireAuth) {
        throw new ApiError("برای دسترسی به این بخش ابتدا وارد شوید", 401, null);
      }
    } else {
      finalHeaders["Authorization"] = `Bearer ${token}`;
    }
  }

  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method,
      headers: finalHeaders,
      body: requestBody,
    });
  } catch (networkError) {
    // fetch فقط وقتی reject میشه که اصلا نتونه به سرور وصل بشه (نبود اینترنت، سرور خاموش، CORS و ...)
    throw new ApiError(
      "ارتباط با سرور برقرار نشد. اتصال اینترنت یا در دسترس بودن سرور را بررسی کنید",
      null,
      null
    );
  }

  // بعضی پاسخ‌ها (مثل 204 No Content) بدنه ندارن
  let data = null;
  const rawText = await response.text();
  if (rawText) {
    try {
      data = JSON.parse(rawText);
    } catch (_) {
      // بدنه JSON نبود؛ نادیده می‌گیریم
    }
  }

  if (!response.ok) {
    const serverMessage = data && (data.error || data.detail || data.message);

    if (response.status === 401) {
      throw new ApiError(
        serverMessage || "انجام این عملیات از سمت سرور نیاز به احراز هویت دارد",
        401,
        data
      );
    }

    if (response.status === 403) {
      throw new ApiError(
        serverMessage || "شما اجازه‌ی دسترسی به این بخش را ندارید",
        403,
        data
      );
    }

    if (response.status === 404) {
      throw new ApiError(serverMessage || "اطلاعات مورد نظر یافت نشد", 404, data);
    }

    if (response.status >= 500) {
      throw new ApiError(
        "مشکلی در سرور پیش آمده است. لطفا کمی بعد دوباره تلاش کنید",
        response.status,
        data
      );
    }

    throw new ApiError(serverMessage || "خطایی رخ داد. لطفا دوباره تلاش کنید", response.status, data);
  }

  return data;
}

export default apiRequest;
