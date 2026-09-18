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
      }
    };
    fetchLocations();
  }, []);


  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      await locationService.createEvent(selectedLocation, text);

      setSuccess("رویداد با موفقیت ایجاد شد ✅");
      setSelectedLocation("");   // ✅ use setter, not value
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

    <section className="event-section">
      <h2 className="section-heading">ایجاد رویداد جدید</h2>

      <form className="event-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="location">انتخاب مکان:</label>
          <select
            id="location"
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            required
          >
            <option value="">-- انتخاب کنید --</option>
            {locations.map((loc) => (
              <option key={loc.id} value={loc.id}>
                {loc.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="description">شرح رویداد:</label>
          <textarea
            id="description"
            value={text}
            onChange={(e) => setText(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="submit-btn loading-button" disabled={loading}>
          {loading ? "در حال ارسال..." : "ایجاد رویداد"}
        </button>
      </form>

      {error && <p className="form-error">{error}</p>}
      {success && <p className="form-success">{success}</p>}
    </section>

    <Footer />
  </div>
);
};


export default CreateEvent;
