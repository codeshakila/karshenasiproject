import React, { useState, useEffect } from "react";
import locationService from "../services/locationService";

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
      // Adjust URL to match your Django endpoint
      const event = await locationService.createEvent(selectedLocation , text);
      setSuccess("رویداد با موفقیت ایجاد شد ✅");
      selectedLocation("");
      setText("");
    } catch (err) {
      if (err.response) {
        setError(err.response.data.error || "خطا در ایجاد رویداد");
      } else {
        setError("مشکلی در ارتباط با سرور رخ داد");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "500px", margin: "0 auto" }}>
      <h2>ایجاد رویداد جدید</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>انتخاب مکان:</label>
          <select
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

        <div>
          <label>شرح رویداد:</label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            required
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "در حال ارسال..." : "ایجاد رویداد"}
        </button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {success && <p style={{ color: "green" }}>{success}</p>}
    </div>
  );
};


export default CreateEvent;