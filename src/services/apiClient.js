// src/services/apiClient.js
// نقطه‌ی مرکزی همه‌ی درخواست‌های شبکه.
// هدف: یکسان‌سازی مدیریت خطا (قطعی شبکه، ۴۰۱/۴۰۳/۴۰۴/۵xx) برای تمام سرویس‌ها.

export const API_BASE_URL = "http://127.0.0.1:8000";

const FIELD_LABELS = {
  username: "نام کاربری",
  password: "رمز عبور",
  old_password: "رمز عبور فعلی",
  new_password: "رمز عبور جدید",
  confirm_password: "تکرار رمز عبور",
  first_name: "نام",
  last_name: "نام خانوادگی",
  email: "ایمیل",
  user_type: "نوع کاربر",
  phone_number: "شماره تماس",
  name: "نام",
  address: "آدرس",
  description: "توضیحات",
  category: "دسته‌بندی",
  location_id: "شناسه مکان",
  text: "متن",
  code: "کد تأیید",
  non_field_errors: "خطا",
  detail: "خطا",
};

const getFieldLabel = (field) =>
  FIELD_LABELS[field] ||
  field
    .replace(/_/g, " ")
    .replace(/\b\w/g, (character) => character.toUpperCase());

const getStatusErrorMessage = (status) => {
  if (status === 400) {
    return "اطلاعات ارسال‌شده کامل یا معتبر نیست. موارد مشخص‌شده را بررسی و دوباره تلاش کنید.";
  }
  if (status === 401) {
    return "احراز هویت انجام نشد. لطفاً اطلاعات ورود را بررسی کنید یا دوباره وارد شوید.";
  }
  if (status === 403) {
    return "شما اجازه انجام این کار را ندارید. با حساب کاربری مناسب وارد شوید.";
  }
  if (status === 404) {
    return "اطلاعات موردنظر پیدا نشد یا ممکن است حذف شده باشد.";
  }
  if (status === 408) {
    return "زمان اتصال به سرور تمام شد. لطفاً دوباره تلاش کنید.";
  }
  if (status === 429) {
    return "تعداد درخواست‌ها بیش از حد مجاز است. چند لحظه صبر کنید و دوباره تلاش کنید.";
  }
  if (status >= 500) {
    return "سرور با مشکل مواجه شده است. اطلاعات شما حفظ می‌شود؛ لطفاً چند لحظه بعد دوباره تلاش کنید.";
  }
  return "";
};

const translateErrorMessage = (value, field = "") => {
  const message = String(value || "").trim();
  if (!message) return "";

  const normalizedMessage = message
    .toLowerCase()
    .replace(/^[.!؟]+/g, "")
    .replace(/[.!؟]+$/g, "")
    .replace(/\s+/g, " ");

  if (
    normalizedMessage === "invalid credentials" ||
    normalizedMessage === "invalid username or password" ||
    normalizedMessage.includes("no active account found") ||
    normalizedMessage.includes("unable to log in with provided credentials") ||
    normalizedMessage === "نام کاربری یا رمز ورود اشتباه است" ||
    normalizedMessage === "نام کاربری یا رمز عبور اشتباه است"
  ) {
    return "نام کاربری یا رمز عبور اشتباه است. اطلاعات واردشده با حسابی مطابقت ندارد؛ هر دو مورد را بررسی کنید.";
  }

  if (
    normalizedMessage.includes("token is invalid") ||
    normalizedMessage.includes("token not valid") ||
    normalizedMessage.includes("token has expired") ||
    normalizedMessage.includes("invalid refresh token")
  ) {
    return "نشست شما منقضی یا نامعتبر شده است. لطفاً دوباره وارد حساب شوید.";
  }

  if (normalizedMessage === "refresh token required") {
    return "اطلاعات خروج از حساب کامل نیست. نشست فعلی پاک شد؛ می‌توانید دوباره وارد شوید.";
  }

  if (normalizedMessage.includes("توکن یافت نشد")) {
    return "نشست فعالی پیدا نشد. لطفاً دوباره وارد حساب شوید.";
  }

  if (
    normalizedMessage.includes("authentication credentials were not provided") ||
    normalizedMessage === "authentication required" ||
    normalizedMessage.includes("authentication required for")
  ) {
    return "برای انجام این کار باید وارد حساب کاربری خود شوید.";
  }

  if (
    normalizedMessage === "permission denied" ||
    normalizedMessage.includes("you do not have permission")
  ) {
    return "شما اجازه انجام این کار را ندارید. سطح دسترسی حساب خود را بررسی کنید.";
  }

  if (normalizedMessage === "failed to fetch" || normalizedMessage.includes("networkerror")) {
    return "ارتباط با سرور برقرار نشد. اتصال اینترنت و روشن بودن بک‌اند را بررسی کنید.";
  }

  if (
    normalizedMessage === "invalid json format" ||
    normalizedMessage.includes("invalid input format")
  ) {
    return "اطلاعات ارسالی قابل پردازش نیست. فرم را بررسی و دوباره ارسال کنید.";
  }

  if (
    normalizedMessage === "an unexpected error occurred" ||
    normalizedMessage === "internal server error"
  ) {
    return "خطای غیرمنتظره‌ای در سرور رخ داد. لطفاً چند لحظه بعد دوباره تلاش کنید.";
  }

  if (normalizedMessage.includes("already exists") || normalizedMessage.includes("از قبل موجود است")) {
    if (field === "username" || normalizedMessage.includes("نام کاربری")) {
      return "این نام کاربری قبلاً ثبت شده است. نام کاربری دیگری انتخاب کنید.";
    }
    if (field === "email" || normalizedMessage.includes("ایمیل")) {
      return "این ایمیل قبلاً ثبت شده است. ایمیل دیگری وارد کنید یا وارد حساب شوید.";
    }
    return "این اطلاعات قبلاً ثبت شده است. مقدار دیگری وارد کنید.";
  }

  if (
    normalizedMessage === "this field is required" ||
    normalizedMessage === "this field may not be blank" ||
    normalizedMessage === "this field may not be null" ||
    normalizedMessage === "field required"
  ) {
    return field ? `وارد کردن ${getFieldLabel(field)} الزامی است.` : "تکمیل این فیلد الزامی است.";
  }

  if (normalizedMessage.includes("valid url") || normalizedMessage.includes("valid uri")) {
    return "لینک واردشده معتبر نیست. آدرس را با http:// یا https:// وارد کنید.";
  }

  if (normalizedMessage.includes("ensure this field has at least")) {
    return field
      ? `${getFieldLabel(field)} کوتاه است. مقدار بیشتری وارد کنید.`
      : "مقدار واردشده کوتاه است. مقدار بیشتری وارد کنید.";
  }

  if (normalizedMessage.includes("ensure this field has no more than")) {
    return field
      ? `${getFieldLabel(field)} بیش از حد مجاز طولانی است. مقدار کوتاه‌تری وارد کنید.`
      : "مقدار واردشده بیش از حد مجاز طولانی است.";
  }

  if (normalizedMessage.includes("valid email") || normalizedMessage.includes("valid e-mail")) {
    return "ایمیل واردشده معتبر نیست. نمونه درست: name@example.com";
  }

  if (normalizedMessage.includes("valid phone") || normalizedMessage.includes("phone number")) {
    return "شماره تماس واردشده معتبر نیست. شماره را با قالب صحیح وارد کنید.";
  }

  if (
    normalizedMessage.includes("password") &&
    (normalizedMessage.includes("short") || normalizedMessage.includes("at least"))
  ) {
    return "رمز عبور کوتاه است. رمز عبور باید حداقل ۶ کاراکتر باشد.";
  }

  if (normalizedMessage.includes("password") && normalizedMessage.includes("too common")) {
    return "رمز عبور انتخاب‌شده بسیار رایج است. یک رمز عبور متفاوت و قوی‌تر انتخاب کنید.";
  }

  if (normalizedMessage.includes("password") && normalizedMessage.includes("entirely numeric")) {
    return "رمز عبور نمی‌تواند فقط از عدد تشکیل شده باشد. از حروف و نمادها هم استفاده کنید.";
  }

  if (normalizedMessage.includes("password") && normalizedMessage.includes("match")) {
    return "رمز عبور و تکرار آن یکسان نیستند. هر دو مقدار را بررسی کنید.";
  }

  if (normalizedMessage.includes("user not found") || normalizedMessage === "user not found") {
    return "کاربری با این مشخصات پیدا نشد. نام کاربری را بررسی کنید.";
  }

  if (normalizedMessage.includes("location not found")) {
    return "مکان موردنظر پیدا نشد یا ممکن است حذف شده باشد.";
  }

  if (normalizedMessage.includes("service provider not found")) {
    return "پروفایل ارائه‌دهنده خدمات پیدا نشد یا هنوز تکمیل نشده است.";
  }

  if (normalizedMessage.includes("wrong type")) {
    return "نوع حساب انتخاب‌شده با این عملیات سازگار نیست. نوع حساب را بررسی کنید.";
  }

  if (normalizedMessage.includes("comment not found")) {
    return "نظر موردنظر پیدا نشد یا ممکن است حذف شده باشد.";
  }

  if (
    normalizedMessage.includes("does not exist") ||
    normalizedMessage === "not found" ||
    normalizedMessage.endsWith(" not found")
  ) {
    return "اطلاعات موردنظر پیدا نشد یا ممکن است حذف شده باشد.";
  }

  if (normalizedMessage.includes("method not allowed")) {
    return "این عملیات برای این بخش مجاز نیست.";
  }

  if (normalizedMessage.includes("only service provider")) {
    return "فقط ارائه‌دهندگان خدمات می‌توانند این عملیات را انجام دهند.";
  }

  if (normalizedMessage.includes("only service user")) {
    return "فقط کاربران عادی می‌توانند این عملیات را انجام دهند.";
  }

  if (normalizedMessage.includes("only edit your own") || normalizedMessage.includes("only delete your own")) {
    return "فقط می‌توانید محتوای متعلق به خودتان را ویرایش یا حذف کنید.";
  }

  return message;
};

const formatErrorValue = (value, field = "") => {
  if (value === null || value === undefined) return "";

  if (typeof value === "string") {
    return translateErrorMessage(value, field);
  }

  if (typeof value === "number" || typeof value === "boolean") {
    return String(value);
  }

  if (Array.isArray(value)) {
    return value.map((item) => formatErrorValue(item, field)).filter(Boolean).join("، ");
  }

  if (typeof value === "object") {
    return Object.entries(value)
      .map(([field, fieldValue]) => {
        const message = formatErrorValue(fieldValue, field);
        return message ? `${getFieldLabel(field)}: ${message}` : "";
      })
      .filter(Boolean)
      .join(" | ");
  }

  return "";
};

export const getFriendlyErrorMessage = (
  error,
  fallback = "خطایی رخ داد. لطفاً دوباره تلاش کنید"
) => {
  const serverData = error?.data;
  const rawMessage =
    serverData &&
    (serverData.error || serverData.detail || serverData.message || serverData);
  const message = formatErrorValue(rawMessage || error?.message || error);
  const englishWords = message.match(/[A-Za-z]{3,}/g) || [];
  const persianWords = message.match(/[\u0600-\u06ff]+/g) || [];
  const hasUntranslatedEnglish =
    englishWords.length > 0 && englishWords.length >= persianWords.length;
  return hasUntranslatedEnglish
    ? getStatusErrorMessage(error?.status) || fallback
    : message || getStatusErrorMessage(error?.status) || fallback;
};

// خطای سفارشی که همیشه پیام قابل‌نمایش به کاربر + کد وضعیت HTTP رو همراه خودش داره
export class ApiError extends Error {
  constructor(message, status = null, data = null) {
    super(formatErrorValue(message) || "خطایی رخ داد. لطفاً دوباره تلاش کنید");
    this.name = "ApiError";
    this.status = status; // null یعنی خطای شبکه (سرور اصلا جواب نداده)
    this.data = data; // بدنه‌ی خام پاسخ سرور (در صورت وجود)
  }
}

const refreshAccessToken = async () => {
  const refreshToken = localStorage.getItem("refresh_token");
  if (!refreshToken || refreshToken === "undefined" || refreshToken === "null") {
    return false;
  }

  try {
    const response = await fetch(`${API_BASE_URL}/accounts/token/refresh/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refresh: refreshToken }),
    });

    const rawText = await response.text();
    const payload = rawText ? JSON.parse(rawText) : null;
    const data = payload?.data || payload || {};
    const accessToken = data.access || data.access_token;

    if (!response.ok || !accessToken) {
      throw new Error("Token refresh failed");
    }

    localStorage.setItem("access_token", accessToken);
    if (data.refresh) {
      localStorage.setItem("refresh_token", data.refresh);
    }
    return true;
  } catch (_) {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    return false;
  }
};

/**
 * @param {string} path - مسیر نسبی API، مثل '/profile/'
 * @param {object} options
 * @param {'GET'|'POST'|'PUT'|'PATCH'|'DELETE'} [options.method]
 * @param {object} [options.body] - برای JSON بدنه‌ها (خودکار stringify میشه)
 * @param {FormData} [options.formData] - برای آپلود فایل، به‌جای body
 * @param {boolean} [options.auth=true] - اگه true باشه هدر Authorization اضافه میشه
 * @param {boolean} [options.requireAuth=true] - اگه true باشه و توکن نباشه، بدون تماس با سرور خطا میده
 */
export async function apiRequest(
  path,
  {
    method = "GET",
    body,
    formData,
    auth = true,
    requireAuth = false,
    headers = {},
    retryOnAuthError = true,
  } = {}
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
    if (
      response.status === 401 &&
      auth &&
      retryOnAuthError &&
      path !== "/accounts/token/refresh/" &&
      path !== "/accounts/login/"
    ) {
      const refreshed = await refreshAccessToken();
      if (refreshed) {
        return apiRequest(path, {
          method,
          body,
          formData,
          auth,
          requireAuth,
          headers,
          retryOnAuthError: false,
        });
      }
    }

    const serverMessage = formatErrorValue(
      data && (data.error || data.detail || data.message || data)
    );

    if (response.status === 401) {
      throw new ApiError(
        serverMessage || getStatusErrorMessage(401),
        401,
        data
      );
    }

    if (response.status === 403) {
      throw new ApiError(
        serverMessage || getStatusErrorMessage(403),
        403,
        data
      );
    }

    if (response.status === 404) {
      throw new ApiError(serverMessage || getStatusErrorMessage(404), 404, data);
    }

    if (response.status >= 500) {
      throw new ApiError(
        serverMessage || getStatusErrorMessage(response.status),
        response.status,
        data
      );
    }

    throw new ApiError(
      serverMessage || getStatusErrorMessage(response.status) || "خطایی رخ داد. لطفاً دوباره تلاش کنید.",
      response.status,
      data
    );
  }

  return data;
}

export default apiRequest;
