// src/components/utils/validation.js - اضافه کردن این تابع

export const validateLocation = (data) => {
  const errors = {};

  if (!data.name || data.name.trim() === '') {
    errors.name = 'نام مکان الزامی است';
  } else if (data.name.length < 3) {
    errors.name = 'نام مکان باید حداقل 3 کاراکتر باشد';
  }

  if (!data.category) {
    errors.category = 'دسته‌بندی الزامی است';
  }

  if (!data.address || data.address.trim() === '') {
    errors.address = 'آدرس الزامی است';
  }

  if (!data.latitude || data.latitude === '') {
    errors.latitude = 'عرض جغرافیایی الزامی است';
  } else if (isNaN(data.latitude) || data.latitude < -90 || data.latitude > 90) {
    errors.latitude = 'عرض جغرافیایی باید بین -90 تا 90 باشد';
  }

  if (!data.longitude || data.longitude === '') {
    errors.longitude = 'طول جغرافیایی الزامی است';
  } else if (isNaN(data.longitude) || data.longitude < -180 || data.longitude > 180) {
    errors.longitude = 'طول جغرافیایی باید بین -180 تا 180 باشد';
  }

  if (data.phone && !/^[0-9\-+() ]+$/.test(data.phone)) {
    errors.phone = 'شماره تماس نامعتبر است';
  }

  return errors;
};
