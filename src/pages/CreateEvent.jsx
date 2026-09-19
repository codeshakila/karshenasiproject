import React, { useState, useEffect } from "react";
import locationService from "../services/locationService";
import { getFriendlyErrorMessage } from "../services/apiClient";
import Header from "../components/Layout/Header1";
import Footer from "../components/Layout/Footer";
import "../styles/createevent.css";

const CreateEvent = () => {
  const [locations, setLocations] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState("");
  const [text, setText] = useState("");
  const [locationsLoading, setLocationsLoading] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  useEffect(() => {
    const fetchLocations = async () => {
      try {
        const locationsData = await locationService.getRecreationalLocations({});
        setLocations(locationsData);
      } catch (err) {
        setError(getFriendlyErrorMessage(err, "دریافت لیست مکان‌ها انجام نشد. اتصال به سرور و وضعیت ورود را بررسی کنید."));
      } finally {
        setLocationsLoading(false);
      }
    };
    fetchLocations();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedLocation || !text.trim()) {
      setError("لطفاً مکان و شرح رویداد را کامل کنید.");
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      await locationService.createEvent(selectedLocation, text.trim());

      setSuccess("رویداد با موفقیت ایجاد شد.");
      setSelectedLocation("");
      setText("");
    } catch (err) {
      setError(getFriendlyErrorMessage(err, "ایجاد رویداد انجام نشد. مکان، متن رویداد و سطح دسترسی خود را بررسی کنید."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="event-page">
      <Header />

      <main className="event-main">
        <section className="event-layout" aria-labelledby="event-page-title">
          <div className="event-intro">
            <span className="event-eyebrow">مدیریت رویدادها</span>
            <div className="event-intro-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <rect x="3" y="5" width="18" height="16" rx="3" />
                <path d="M16 3v4M8 3v4M3 10h18M12 14v4M10 16h4" />
              </svg>
            </div>
            <h1 id="event-page-title">یک تجربه تازه بساز</h1>
            <p>
              مکان موردنظر را انتخاب کن و توضیح کوتاه و روشنی از رویداد بنویس
              تا کاربران راحت‌تر برای حضور تصمیم بگیرند.
            </p>

            <div className="event-guidelines">
              <div className="event-guideline">
                <span aria-hidden="true">۱</span>
                <div>
                  <strong>مکان را انتخاب کن</strong>
                  <small>رویداد به صفحه همان مکان متصل می‌شود.</small>
                </div>
              </div>
              <div className="event-guideline">
                <span aria-hidden="true">۲</span>
                <div>
                  <strong>جزئیات را واضح بنویس</strong>
                  <small>موضوع و حال‌وهوای رویداد را کوتاه توضیح بده.</small>
                </div>
              </div>
            </div>
          </div>

          <div className="event-card">
            <div className="event-card-header">
              <div>
                <span>فرم ساخت رویداد</span>
                <h2>اطلاعات رویداد جدید</h2>
              </div>
              <div className="event-card-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </div>
            </div>

            {error && (
              <div className="event-alert event-alert-error" role="alert">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 8v5M12 16h.01" />
                </svg>
                <span>{error}</span>
              </div>
            )}

            {success && (
              <div className="event-alert event-alert-success" role="status" aria-live="polite">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <path d="m8 12 2.5 2.5L16 9" />
                </svg>
                <span>{success}</span>
              </div>
            )}

            <form className="event-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="location">مکان برگزاری</label>
                <div className="event-field">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                    <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                  <select
                    id="location"
                    value={selectedLocation}
                    onChange={(e) => setSelectedLocation(e.target.value)}
                    disabled={locationsLoading}
                    required
                  >
                    <option value="">
                      {locationsLoading ? "در حال دریافت مکان‌ها..." : "یک مکان را انتخاب کنید"}
                    </option>
                    {locations.map((loc) => (
                      <option key={loc.id} value={loc.id}>
                        {loc.name}
                      </option>
                    ))}
                  </select>
                </div>
                <small className="field-hint">فقط مکان‌های قابل دسترس در این فهرست نمایش داده می‌شوند.</small>
              </div>

              <div className="form-group">
                <label htmlFor="description">شرح رویداد</label>
                <textarea
                  id="description"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="مثلاً موضوع رویداد، زمان تقریبی و تجربه‌ای که برای کاربران فراهم می‌شود..."
                  rows={6}
                  required
                />
                <small className="field-hint">متنی ساده و قابل فهم بنویس.</small>
              </div>

              <button
                type="submit"
                className="submit-btn loading-button"
                disabled={loading || locationsLoading || !selectedLocation || !text.trim()}
              >
                {loading ? (
                  <>
                    <span className="event-button-spinner" aria-hidden="true" />
                    <span>در حال ایجاد رویداد...</span>
                  </>
                ) : (
                  <>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                    <span>ایجاد رویداد</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default CreateEvent;
