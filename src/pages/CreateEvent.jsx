import React, { useState, useEffect } from "react";
import locationService from "../services/locationService";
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
        setError("خطا در دریافت لیست مکان‌ها");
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
      const event = await locationService.createEvent(selectedLocation, text);

      setSuccess("رویداد با موفقیت ایجاد شد ✅");
      setSelectedLocation("");   // ✅ use setter, not value
      setText("");
    } catch (err) {
      if (err.response) {
        setError(err.response.data.error || "خطا در ایجاد رویداد");
      } else {
        setError(err.message || "مشکلی در ارتباط با سرور رخ داد");
      }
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

        <button type="submit" className="submit-btn" disabled={loading}>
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