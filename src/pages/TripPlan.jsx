import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Layout/Header";
import Footer from "../components/Layout/Footer";
import locationService from "../services/locationService";
import { getFriendlyErrorMessage } from "../services/apiClient";
import "../styles/tripPlan.css";

const PLAN_STORAGE_KEY = "kojabaram_trip_plan";
const PERSIAN_MONTHS = [
  "فروردین",
  "اردیبهشت",
  "خرداد",
  "تیر",
  "مرداد",
  "شهریور",
  "مهر",
  "آبان",
  "آذر",
  "دی",
  "بهمن",
  "اسفند",
];
const PERSIAN_WEEKDAYS = ["شنبه", "یکشنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه", "پنجشنبه", "جمعه"];

// تبدیل تاریخ با تقویم رسمی فارسی مرورگر انجام می‌شود تا کبیسه‌ها و شروع سال
// دقیقاً مطابق تاریخ ایران محاسبه شوند.
const persianDateFormatter = new Intl.DateTimeFormat("en-US-u-ca-persian-nu-latn", {
  year: "numeric",
  month: "numeric",
  day: "numeric",
});

const getPersianDateParts = (date) => {
  const parts = persianDateFormatter.formatToParts(date).reduce((result, part) => {
    if (part.type === "year" || part.type === "month" || part.type === "day") {
      result[part.type] = Number(part.value);
    }
    return result;
  }, {});

  return { year: parts.year, month: parts.month, day: parts.day };
};

const gregorianToJalali = (year, month, day) =>
  getPersianDateParts(new Date(year, month - 1, day));

const jalaliToGregorian = (year, month, day) => {
  const estimatedDate = new Date(year + 621, month - 1, day);

  // تقریب اولیه کافی است؛ با جستجوی اطراف آن، تاریخ دقیق جلالی پیدا می‌شود.
  for (let offset = -370; offset <= 370; offset += 1) {
    const candidate = new Date(estimatedDate);
    candidate.setDate(estimatedDate.getDate() + offset);
    const parts = getPersianDateParts(candidate);

    if (parts.year === year && parts.month === month && parts.day === day) {
      return {
        year: candidate.getFullYear(),
        month: candidate.getMonth() + 1,
        day: candidate.getDate(),
      };
    }
  }

  throw new Error("تبدیل تاریخ شمسی انجام نشد");
};

const jalaliMonthLength = (year, month) => {
  if (month <= 6) return 31;
  if (month <= 11) return 30;

  const start = jalaliToGregorian(year, 12, 1);
  const nextYear = jalaliToGregorian(year + 1, 1, 1);
  const startUtc = Date.UTC(start.year, start.month - 1, start.day);
  const nextYearUtc = Date.UTC(nextYear.year, nextYear.month - 1, nextYear.day);
  return Math.round((nextYearUtc - startUtc) / 86400000);
};

const toPersianDigits = (value) =>
  String(value).replace(/\d/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[digit]);

const padNumber = (value) => String(value).padStart(2, "0");

const isoToJalali = (value) => {
  if (!value) return null;
  const [year, month, day] = String(value).split("-").map(Number);
  if (![year, month, day].every(Number.isFinite)) return null;
  return gregorianToJalali(year, month, day);
};

const jalaliToIso = (year, month, day) => {
  const gregorian = jalaliToGregorian(year, month, day);
  return `${gregorian.year}-${padNumber(gregorian.month)}-${padNumber(gregorian.day)}`;
};

const getTodayJalali = () => {
  const today = new Date();
  return gregorianToJalali(today.getFullYear(), today.getMonth() + 1, today.getDate());
};

const PersianDatePicker = ({ label, value, onChange }) => {
  const pickerRef = React.useRef(null);
  const selectedDate = useMemo(() => isoToJalali(value), [value]);
  const initialDate = selectedDate || getTodayJalali();
  const [isOpen, setIsOpen] = useState(false);
  const [viewYear, setViewYear] = useState(initialDate.year);
  const [viewMonth, setViewMonth] = useState(initialDate.month);

  useEffect(() => {
    if (selectedDate) {
      setViewYear(selectedDate.year);
      setViewMonth(selectedDate.month);
    }
  }, [selectedDate]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const closeOnOutsideClick = (event) => {
      if (pickerRef.current && !pickerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", closeOnOutsideClick);
    return () => document.removeEventListener("mousedown", closeOnOutsideClick);
  }, [isOpen]);

  const shiftMonth = (amount) => {
    let nextMonth = viewMonth + amount;
    let nextYear = viewYear;
    if (nextMonth > 12) {
      nextMonth = 1;
      nextYear += 1;
    }
    if (nextMonth < 1) {
      nextMonth = 12;
      nextYear -= 1;
    }
    setViewMonth(nextMonth);
    setViewYear(nextYear);
  };

  const firstDay = jalaliToGregorian(viewYear, viewMonth, 1);
  const firstWeekday = (new Date(firstDay.year, firstDay.month - 1, firstDay.day).getDay() + 1) % 7;
  const monthDays = jalaliMonthLength(viewYear, viewMonth);
  const calendarCells = Array.from({ length: firstWeekday + monthDays }, (_, index) =>
    index < firstWeekday ? null : index - firstWeekday + 1
  );

  return (
    <div className="trip-field trip-date-field" ref={pickerRef}>
      <span>{label}</span>
      <button
        type="button"
        className={`trip-date-trigger ${value ? "selected" : ""}`}
        onClick={() => setIsOpen((current) => !current)}
        aria-expanded={isOpen}
      >
        <span>{selectedDate ? `${toPersianDigits(selectedDate.year)}/${toPersianDigits(padNumber(selectedDate.month))}/${toPersianDigits(padNumber(selectedDate.day))}` : "انتخاب تاریخ"}</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
          <rect x="3" y="4" width="18" height="17" rx="2" strokeWidth="1.8" />
          <path d="M8 2v4M16 2v4M3 9h18" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </button>

      {isOpen && (
        <div className="persian-calendar" role="dialog" aria-label={`انتخاب ${label}`}>
          <div className="persian-calendar-header">
            <button type="button" onClick={() => shiftMonth(1)} aria-label="ماه بعد">‹</button>
            <strong>{PERSIAN_MONTHS[viewMonth - 1]} {toPersianDigits(viewYear)}</strong>
            <button type="button" onClick={() => shiftMonth(-1)} aria-label="ماه قبل">›</button>
          </div>
          <div className="persian-calendar-weekdays">
            {PERSIAN_WEEKDAYS.map((weekday) => <span key={weekday}>{weekday.slice(0, 2)}</span>)}
          </div>
          <div className="persian-calendar-days">
            {calendarCells.map((day, index) => {
              const isSelected = day && selectedDate && selectedDate.year === viewYear && selectedDate.month === viewMonth && selectedDate.day === day;
              return day ? (
                <button
                  key={`${viewYear}-${viewMonth}-${day}`}
                  type="button"
                  className={isSelected ? "selected" : ""}
                  onClick={() => {
                    onChange(jalaliToIso(viewYear, viewMonth, day));
                    setIsOpen(false);
                  }}
                >
                  {toPersianDigits(day)}
                </button>
              ) : (
                <span key={`empty-${index}`} aria-hidden="true" />
              );
            })}
          </div>
          {value && (
            <button type="button" className="persian-calendar-clear" onClick={() => { onChange(""); setIsOpen(false); }}>
              پاک کردن تاریخ
            </button>
          )}
        </div>
      )}
    </div>
  );
};

const createDay = (number) => ({
  id: `day-${number}`,
  title: `روز ${number}`,
  items: [],
});

const createDefaultPlan = () => ({
  title: "سفر جدید من",
  destination: "",
  startDate: "",
  endDate: "",
  budget: "",
  days: [createDay(1)],
});

const readSavedPlan = () => {
  try {
    const savedPlan = window.localStorage.getItem(PLAN_STORAGE_KEY);
    if (!savedPlan) return createDefaultPlan();

    const parsedPlan = JSON.parse(savedPlan);
    const days = Array.isArray(parsedPlan.days) && parsedPlan.days.length > 0
      ? parsedPlan.days.map((day, index) => ({
          ...createDay(index + 1),
          ...day,
          id: day.id || `day-${index + 1}`,
          title: day.title || `روز ${index + 1}`,
          items: Array.isArray(day.items) ? day.items : [],
        }))
      : [createDay(1)];

    return { ...createDefaultPlan(), ...parsedPlan, days };
  } catch (error) {
    console.error("خطا در خواندن پلن ذخیره‌شده:", error);
    return createDefaultPlan();
  }
};

const getLocationKey = (location) =>
  String(location.locationId ?? location.location_id ?? location.id);

const getMediaImage = (location) =>
  location.image || location.thumbnail || (location.type === "image" ? location.url : "");

const TripPlan = () => {
  const navigate = useNavigate();
  const [plan, setPlan] = useState(readSavedPlan);
  const [favorites, setFavorites] = useState([]);
  const [loadingFavorites, setLoadingFavorites] = useState(true);
  const [favoritesError, setFavoritesError] = useState("");
  const [favoriteQuery, setFavoriteQuery] = useState("");
  const [selectedDayId, setSelectedDayId] = useState("day-1");
  const [notice, setNotice] = useState(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(PLAN_STORAGE_KEY, JSON.stringify(plan));
    } catch (error) {
      console.error("خطا در ذخیره پلن سفر:", error);
    }
  }, [plan]);

  useEffect(() => {
    const selectedDayExists = plan.days.some((day) => day.id === selectedDayId);
    if (!selectedDayExists) {
      setSelectedDayId(plan.days[0]?.id || "day-1");
    }
  }, [plan.days, selectedDayId]);

  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        setLoadingFavorites(true);
        setFavoritesError("");
        const data = await locationService.getLikedMedia();
        setFavorites(Array.isArray(data) ? data : []);
      } catch (error) {
        setFavoritesError(
          getFriendlyErrorMessage(
            error,
            "دریافت علاقه‌مندی‌ها انجام نشد. اتصال به سرور و وضعیت ورود را بررسی کنید."
          )
        );
      } finally {
        setLoadingFavorites(false);
      }
    };

    fetchFavorites();
  }, []);

  const uniqueFavorites = useMemo(() => {
    const locations = new Map();
    favorites.forEach((favorite) => {
      const key = getLocationKey(favorite);
      if (!locations.has(key)) locations.set(key, favorite);
    });
    return Array.from(locations.values());
  }, [favorites]);

  const filteredFavorites = useMemo(() => {
    const query = favoriteQuery.trim().toLowerCase();
    if (!query) return uniqueFavorites;

    return uniqueFavorites.filter((favorite) =>
      [favorite.name, favorite.address, favorite.category]
        .filter(Boolean)
        .some((value) => String(value).toLowerCase().includes(query))
    );
  }, [favoriteQuery, uniqueFavorites]);

  const allPlanItems = useMemo(
    () => plan.days.flatMap((day) => day.items || []),
    [plan.days]
  );

  const currentDay = plan.days.find((day) => day.id === selectedDayId) || plan.days[0];
  const completedItems = allPlanItems.filter((item) => item.completed).length;
  const completionPercentage = allPlanItems.length
    ? Math.round((completedItems / allPlanItems.length) * 100)
    : 0;

  const showNotice = (type, message) => {
    setNotice({ type, message });
    window.setTimeout(() => setNotice(null), 3500);
  };

  const handlePlanFieldChange = (field, value) => {
    setPlan((currentPlan) => ({ ...currentPlan, [field]: value }));
  };

  const handleDaysCountChange = (event) => {
    const requestedCount = Number(event.target.value);
    if (!Number.isFinite(requestedCount)) return;

    const nextCount = Math.min(14, Math.max(1, Math.round(requestedCount)));

    setPlan((currentPlan) => {
      const previousDays = currentPlan.days || [];
      let nextDays = previousDays
        .slice(0, nextCount)
        .map((day, index) => ({
          ...day,
          title: `روز ${index + 1}`,
          items: [...(day.items || [])],
        }));

      if (nextCount > previousDays.length) {
        nextDays = [
          ...nextDays,
          ...Array.from(
            { length: nextCount - previousDays.length },
            (_, index) => createDay(previousDays.length + index + 1)
          ),
        ];
      } else if (nextCount < previousDays.length) {
        const removedItems = previousDays
          .slice(nextCount)
          .flatMap((day) => day.items || []);
        nextDays[nextDays.length - 1].items.push(...removedItems);
      }

      return { ...currentPlan, days: nextDays };
    });
  };

  const isFavoritePlanned = (favorite) =>
    allPlanItems.some(
      (item) => String(item.locationId) === getLocationKey(favorite)
    );

  const handleAddFavorite = (favorite) => {
    const locationId = getLocationKey(favorite);
    if (isFavoritePlanned(favorite)) {
      showNotice("info", "این مکان قبلاً در پلن سفر شما قرار گرفته است.");
      return;
    }

    const newItem = {
      id: `${locationId}-${favorite.id}`,
      locationId,
      mediaId: favorite.id,
      name: favorite.name || "مکان بدون نام",
      address: favorite.address || "آدرس ثبت نشده",
      category: favorite.category || "مکان دیدنی",
      image: getMediaImage(favorite),
      latitude: favorite.latitude,
      longitude: favorite.longitude,
      completed: false,
    };

    setPlan((currentPlan) => ({
      ...currentPlan,
      days: currentPlan.days.map((day) =>
        day.id === selectedDayId
          ? { ...day, items: [...day.items, newItem] }
          : day
      ),
    }));
    showNotice("success", `${newItem.name} به ${currentDay.title} اضافه شد.`);
  };

  const handleRemoveItem = (dayId, itemId) => {
    setPlan((currentPlan) => ({
      ...currentPlan,
      days: currentPlan.days.map((day) =>
        day.id === dayId
          ? { ...day, items: day.items.filter((item) => item.id !== itemId) }
          : day
      ),
    }));
  };

  const handleToggleItem = (dayId, itemId) => {
    setPlan((currentPlan) => ({
      ...currentPlan,
      days: currentPlan.days.map((day) =>
        day.id === dayId
          ? {
              ...day,
              items: day.items.map((item) =>
                item.id === itemId ? { ...item, completed: !item.completed } : item
              ),
            }
          : day
      ),
    }));
  };

  const handleMoveItem = (fromDayId, itemId, toDayId) => {
    if (fromDayId === toDayId) return;

    setPlan((currentPlan) => {
      let movedItem = null;
      const daysWithoutItem = currentPlan.days.map((day) => {
        if (day.id !== fromDayId) return day;
        movedItem = day.items.find((item) => item.id === itemId);
        return { ...day, items: day.items.filter((item) => item.id !== itemId) };
      });

      if (!movedItem) return currentPlan;

      return {
        ...currentPlan,
        days: daysWithoutItem.map((day) =>
          day.id === toDayId ? { ...day, items: [...day.items, movedItem] } : day
        ),
      };
    });
    setSelectedDayId(toDayId);
  };

  const handleSharePlan = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: plan.title,
          text: `پلن سفر ${plan.title}`,
          url: window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        showNotice("success", "لینک صفحه کپی شد.");
      }
    } catch (error) {
      if (error?.name !== "AbortError") {
        showNotice("error", "اشتراک‌گذاری انجام نشد. دوباره تلاش کنید.");
      }
    }
  };

  const handleOpenRoute = () => {
    const routeItems = allPlanItems.filter(
      (item) =>
        item.latitude !== undefined &&
        item.latitude !== null &&
        item.longitude !== undefined &&
        item.longitude !== null
    );

    if (routeItems.length === 0) {
      showNotice("info", "برای مسیریابی، مختصات حداقل یک مکان باید ثبت شده باشد.");
      return;
    }

    const destination = routeItems[routeItems.length - 1];
    const waypoints = routeItems
      .slice(0, -1)
      .map((item) => `${item.latitude},${item.longitude}`)
      .join("|");
    const waypointsQuery = waypoints ? `&waypoints=${encodeURIComponent(waypoints)}` : "";

    window.open(
      `https://www.google.com/maps/dir/?api=1&destination=${destination.latitude},${destination.longitude}${waypointsQuery}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="trip-plan-page" dir="rtl">
      <Header />

      <main className="trip-plan-container">
        <section className="trip-plan-hero">
          <div className="trip-hero-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M3 6.5 12 3l9 3.5v11L12 21l-9-3.5v-11Z" strokeWidth="1.8" />
              <path d="m3 6.5 9 4 9-4M12 10.5V21" strokeWidth="1.8" />
              <path d="m8.5 4.35 9 3.5" strokeWidth="1.8" />
            </svg>
          </div>
          <div>
            <span className="trip-eyebrow">فضای برنامه‌ریزی سفر</span>
            <h1>پلن سفر من</h1>
            <p>مکان‌های موردعلاقه‌ات را کنار هم بچین و سفر بعدی را آماده کن.</p>
          </div>
          <div className="trip-hero-actions">
            <button className="trip-secondary-button" onClick={handleSharePlan}>
              <span aria-hidden="true">↗</span>
              اشتراک‌گذاری
            </button>
            <button className="trip-primary-button" onClick={() => navigate("/explore")}>
              + کشف مکان جدید
            </button>
          </div>
        </section>

        {notice && (
          <div className={`trip-notice ${notice.type}`} role="status">
            <span>{notice.type === "error" ? "!" : notice.type === "success" ? "✓" : "i"}</span>
            {notice.message}
          </div>
        )}

        <section className="trip-overview-grid">
          <div className="trip-settings-card">
            <div className="trip-section-heading">
              <div>
                <span className="trip-heading-kicker">شروع برنامه‌ریزی</span>
                <h2>اطلاعات سفر</h2>
              </div>
              <span className="trip-save-label">ذخیره خودکار</span>
            </div>

            <div className="trip-form-grid">
              <label className="trip-field trip-field-wide">
                <span>نام سفر</span>
                <input
                  type="text"
                  value={plan.title}
                  onChange={(event) => handlePlanFieldChange("title", event.target.value)}
                  placeholder="مثلاً آخر هفته در مشهد"
                />
              </label>
              <label className="trip-field">
                <span>مقصد</span>
                <input
                  type="text"
                  value={plan.destination}
                  onChange={(event) => handlePlanFieldChange("destination", event.target.value)}
                  placeholder="مثلاً مشهد"
                />
              </label>
              <label className="trip-field">
                <span>بودجه تقریبی <small>(تومان)</small></span>
                <input
                  type="number"
                  min="0"
                  value={plan.budget}
                  onChange={(event) => handlePlanFieldChange("budget", event.target.value)}
                  placeholder="مثلاً ۵۰۰۰۰۰۰"
                />
              </label>
              <PersianDatePicker
                label="تاریخ شروع"
                value={plan.startDate}
                onChange={(value) => handlePlanFieldChange("startDate", value)}
              />
              <PersianDatePicker
                label="تاریخ پایان"
                value={plan.endDate}
                onChange={(value) => handlePlanFieldChange("endDate", value)}
              />
            </div>
          </div>

          <div className="trip-stats-card">
            <div className="trip-section-heading">
              <div>
                <span className="trip-heading-kicker">نمای کلی</span>
                <h2>وضعیت سفر</h2>
              </div>
              <div className="trip-progress-ring" style={{ "--progress": `${completionPercentage * 3.6}deg` }}>
                <strong>{completionPercentage}%</strong>
              </div>
            </div>
            <div className="trip-stat-list">
              <div className="trip-stat-row">
                <span><i className="trip-stat-dot blue" /> تعداد روزها</span>
                <strong>{plan.days.length} روز</strong>
              </div>
              <div className="trip-stat-row">
                <span><i className="trip-stat-dot purple" /> مکان‌های برنامه‌ریزی‌شده</span>
                <strong>{allPlanItems.length} مکان</strong>
              </div>
              <div className="trip-stat-row">
                <span><i className="trip-stat-dot green" /> تکمیل‌شده</span>
                <strong>{completedItems} مکان</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="trip-workspace">
          <div className="trip-itinerary-panel">
            <div className="trip-section-heading itinerary-heading">
              <div>
                <span className="trip-heading-kicker">برنامه زمانی</span>
                <h2>برنامه روزانه</h2>
              </div>
              <label className="days-count-control">
                <span>تعداد روز</span>
                <input
                  type="number"
                  min="1"
                  max="14"
                  value={plan.days.length}
                  onChange={handleDaysCountChange}
                  aria-label="تعداد روزهای سفر"
                />
              </label>
            </div>

            <div className="trip-day-tabs" role="tablist" aria-label="روزهای سفر">
              {plan.days.map((day) => (
                <button
                  key={day.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedDayId === day.id}
                  className={selectedDayId === day.id ? "active" : ""}
                  onClick={() => setSelectedDayId(day.id)}
                >
                  <span>{day.title}</span>
                  <small>{day.items.length} مکان</small>
                </button>
              ))}
            </div>

            <div className="trip-day-content">
              <div className="trip-day-title-row">
                <div>
                  <h3>{currentDay?.title}</h3>
                  <p>مکان‌های این روز را به ترتیب بازدید مرتب کن.</p>
                </div>
                <span className="day-count-badge">{currentDay?.items.length || 0} برنامه</span>
              </div>

              {currentDay?.items.length ? (
                <div className="trip-items-list">
                  {currentDay.items.map((item, index) => (
                    <article key={item.id} className={`trip-item-card ${item.completed ? "is-completed" : ""}`}>
                      <div className="trip-item-index">{index + 1}</div>
                      <div className="trip-item-image">
                        {item.image ? (
                          <img src={item.image} alt={item.name} />
                        ) : (
                          <span aria-hidden="true">⌖</span>
                        )}
                      </div>
                      <div className="trip-item-details">
                        <div className="trip-item-title-row">
                          <div>
                            <h4>{item.name}</h4>
                            <p>{item.address}</p>
                          </div>
                          <button
                            type="button"
                            className="trip-remove-button"
                            onClick={() => handleRemoveItem(currentDay.id, item.id)}
                            title="حذف از پلن"
                          >
                            ×
                          </button>
                        </div>
                        <div className="trip-item-actions">
                          <label className="trip-complete-toggle">
                            <input
                              type="checkbox"
                              checked={Boolean(item.completed)}
                              onChange={() => handleToggleItem(currentDay.id, item.id)}
                            />
                            <span>بازدید شد</span>
                          </label>
                          <select
                            value={currentDay.id}
                            onChange={(event) => handleMoveItem(currentDay.id, item.id, event.target.value)}
                            aria-label={`انتقال ${item.name} به روز دیگر`}
                          >
                            {plan.days.map((day) => (
                              <option key={day.id} value={day.id}>{day.title}</option>
                            ))}
                          </select>
                          <button type="button" onClick={() => navigate(`/locations/${item.locationId}`)}>
                            جزئیات مکان
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="trip-day-empty">
                  <div className="trip-empty-icon" aria-hidden="true">✦</div>
                  <h3>برای این روز هنوز برنامه‌ای نداری</h3>
                  <p>از فهرست علاقه‌مندی‌ها یک مکان انتخاب کن و به این روز اضافه‌اش کن.</p>
                  <button type="button" onClick={() => document.querySelector(".trip-favorites-panel")?.scrollIntoView({ behavior: "smooth" })}>
                    انتخاب از علاقه‌مندی‌ها
                  </button>
                </div>
              )}
            </div>
          </div>

          <aside className="trip-favorites-panel">
            <div className="trip-section-heading">
              <div>
                <span className="trip-heading-kicker">مکان‌های ذخیره‌شده</span>
                <h2>افزودن به سفر</h2>
              </div>
              <span className="favorites-count-badge">{uniqueFavorites.length}</span>
            </div>
            <p className="trip-panel-description">مکان‌های لایک‌شده‌ات را به روز انتخاب‌شده اضافه کن.</p>

            <div className="trip-favorites-search">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                <circle cx="11" cy="11" r="7" strokeWidth="2" />
                <path d="m20 20-4-4" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <input
                type="search"
                value={favoriteQuery}
                onChange={(event) => setFavoriteQuery(event.target.value)}
                placeholder="جستجو در علاقه‌مندی‌ها"
              />
            </div>

            {loadingFavorites ? (
              <div className="trip-favorites-state">در حال دریافت علاقه‌مندی‌ها...</div>
            ) : favoritesError ? (
              <div className="trip-favorites-error" role="alert">{favoritesError}</div>
            ) : filteredFavorites.length ? (
              <div className="trip-favorites-list">
                {filteredFavorites.map((favorite) => {
                  const alreadyAdded = isFavoritePlanned(favorite);
                  return (
                    <article key={getLocationKey(favorite)} className={`trip-favorite-item ${alreadyAdded ? "added" : ""}`}>
                      <div className="trip-favorite-image">
                        {getMediaImage(favorite) ? (
                          <img src={getMediaImage(favorite)} alt={favorite.name} />
                        ) : (
                          <span aria-hidden="true">⌖</span>
                        )}
                      </div>
                      <div className="trip-favorite-details">
                        <h3>{favorite.name || "مکان بدون نام"}</h3>
                        <p>{favorite.address || "آدرس ثبت نشده"}</p>
                        <button
                          type="button"
                          disabled={alreadyAdded}
                          onClick={() => handleAddFavorite(favorite)}
                        >
                          {alreadyAdded ? "در پلن قرار دارد" : "+ افزودن به این روز"}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="trip-favorites-state">
                <strong>{favoriteQuery ? "موردی پیدا نشد" : "هنوز علاقه‌مندی‌ای نداری"}</strong>
                <span>{favoriteQuery ? "عبارت دیگری را امتحان کن." : "از اکسپلور چند مکان را لایک کن تا اینجا ببینی."}</span>
                {!favoriteQuery && (
                  <button type="button" onClick={() => navigate("/explore")}>رفتن به اکسپلور</button>
                )}
              </div>
            )}
          </aside>
        </section>

        <section className="trip-route-card">
          <div className="trip-route-icon" aria-hidden="true">⌁</div>
          <div className="trip-route-content">
            <span className="trip-heading-kicker">مسیر پیشنهادی</span>
            <h2>مسیر سفر را یک‌جا ببین</h2>
            <p>
              {allPlanItems.length
                ? `${allPlanItems.length} مکان در برنامه‌ات قرار دارد. می‌توانی ترتیب روزها را تغییر بدهی و مسیر را باز کنی.`
                : "بعد از افزودن مکان‌ها، مسیر کلی سفر و ترتیب بازدید را اینجا مشاهده کن."}
            </p>
          </div>
          <button type="button" className="trip-route-button" onClick={handleOpenRoute} disabled={!allPlanItems.length}>
            باز کردن مسیر در نقشه
            <span aria-hidden="true">←</span>
          </button>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default TripPlan;
