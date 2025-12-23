import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom"; // if using react-router
import locationService from "../services/locationService";
import "../styles/location.css";
import Header from "../components/Layout/Header";
import Header1 from "../components/Layout/Header1";
const API_BASE_URL = "http://127.0.0.1:8000";

const LocationPage = () => {
  const { id } = useParams();
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [newComment, setNewComment] = useState("");
  const [replyText, setReplyText] = useState({});
  const [rate , setRate] = useState();
  const [rateSubmit , setRateSubmit] = useState(false);


  const currentUserType = localStorage.getItem("user_type");

  useEffect(() => {
    const fetchLocation = async () => {
      try {
        if(currentUserType == "serviceuser"){
        const rateL = await locationService.getRateOfLocationByUser(id);
        setRate(rateL.rate);
        if(rateL.rate !=  null){
          setRateSubmit(false);
        }else{
          setRateSubmit(true);
        }
        }
        const data = await locationService.getLocationDetails(id);
        setLocation(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchLocation();
  }, [id]);

  const handleAddComment = async () => {
    if (!newComment.trim()) return;
    try {
      const response = await fetch(`${API_BASE_URL}/home/comment/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
        body: JSON.stringify({
          location_id: id,
          text: newComment,
        }),
      });
      if (!response.ok) throw new Error("خطا در ارسال نظر");
      const data = await response.json();
      setLocation((prev) => ({
        ...prev,
        comments: [data, ...(prev.comments || [])],
      }));
      setNewComment("");
    } catch (err) {
      console.error(err);
    }
  };

  const handleReply = async (commentId) => {
    const text = replyText[commentId];
    if (!text || !text.trim()) return;
    try {
      const response = await fetch(`${API_BASE_URL}/home/comment`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
        body: JSON.stringify({
          location_id: id,
          text,
          parent_id: commentId,
        }),
      });
      if (!response.ok) throw new Error("خطا در ارسال پاسخ");
      const data = await response.json();
      // update replies in state
      setLocation((prev) => ({
        ...prev,
        comments: prev.comments.map((c) =>
          c.id === commentId
            ? { ...c, replies: [...(c.replies || []), data] }
            : c
        ),
      }));
      setReplyText((prev) => ({ ...prev, [commentId]: "" }));
    } catch (err) {
      console.error(err);
    }
  };
const addRateToLocation = async () => {
    try {
      const response = await locationService.addRateToLocation(id , rate);
      if (!response.ok) throw new Error("خطا در امتیازدهی");
      setRateSubmit(true);
    } catch (error) {
      console.error(error);
    }
  };
  if (loading) return <p>در حال بارگذاری...</p>;
  if (error) return <p style={{ color: "red" }}>خطا: {error}</p>;
  if (!location) return <p>لوکیشن یافت نشد</p>;

  return (
    <>
    {currentUserType === "serviceuser" && <Header />}
    {currentUserType === "serviceprovider" && <Header1 />}
    <div className="location-page">
      <h1>{location.name}</h1>
      <p>
        <strong>آدرس:</strong> {location.address}
      </p>
      <p>
        <strong>شماره تماس:</strong> {location.phone_number}
      </p>
      <p>
        <strong>ساعات خدمات:</strong> {location.service_hours}
      </p>
      {location.capacity && (
        <p>
          <strong>ظرفیت:</strong> {location.capacity}
        </p>
      )}
      {location.booking_link && (
        <p>
          <strong>رزرو:</strong>{" "}
          <a
            href={location.booking_link}
            target="_blank"
            rel="noopener noreferrer"
          >
            لینک رزرو
          </a>
        </p>
      )}
      {location.navigation_link && (
        <p>
          <strong>مسیریابی:</strong>{" "}
          <a
            href={location.navigation_link}
            target="_blank"
            rel="noopener noreferrer"
          >
            لینک مسیریابی
          </a>
        </p>
      )}
      {location.description && (
        <p>
          <strong>توضیحات:</strong> {location.description}
        </p>
      )}
      {location.coordinates && (
        <p>
          <strong>مختصات:</strong> {location.coordinates}
        </p>
      )}
      {location.average_cost && (
        <p>
          <strong>میانگین هزینه:</strong> {location.average_cost}
        </p>
      )}
      {location.satisfaction_rate && (
        <p>
          <strong>رضایت:</strong> {location.satisfaction_rate}%
        </p>
      )}
      {location.distance && (
        <p>
          <strong>فاصله:</strong> {location.distance} km
        </p>
      )}
      <p>
        <strong>وضعیت:</strong> {location.status}
      </p>
      <p>
        <strong>تعداد نظرات:</strong> {location.review_count}
      </p>
      <p>
        <strong>تأیید شده:</strong> {location.verified ? "بله" : "خیر"}
      </p>
        {rateSubmit ? (
          <div className="add-comment">
            <h3>امتیاز دهی</h3>
            <textarea onChange={(e) => setRate(e.target.value)} />
            <button onClick={addRateToLocation}>ثبت امتیاز</button>
          </div>
        ) : (
          <p>
            <strong>امتیاز شما به این مجموعه:</strong> {rate}
          </p>
        )}
      <p>
        <strong>تاریخ ایجاد:</strong>{" "}
        {new Date(location.created_at).toLocaleString()}
      </p>
      <p>
        <strong>آخرین بروزرسانی:</strong>{" "}
        {new Date(location.updated_at).toLocaleString()}
      </p>

      {/* Features */}
      {location.features && location.features.length > 0 && (
        <div>
          <h3>ویژگی‌ها:</h3>
          <ul>
            {location.features.map((feature, index) => (
              <li key={index}>{feature}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Media */}
      {location.media && location.media.length > 0 && (
        <div>
          <h3>مدیا:</h3>
          <div className="media-gallery">
            {location.media.map((m) => (
              <div key={m.id} className="media-item">
                {m.type === "image" ? (
                  <img
                    src={m.file}
                    alt={location.name}
                    style={{ maxWidth: "200px" }}
                  />
                ) : (
                  <video controls style={{ maxWidth: "300px" }}>
                    <source src={m.file} type="video/mp4" />
                  </video>
                )}
                <p>
                  لایک‌ها: {m.likes} | بازدیدها: {m.views}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
      {currentUserType === "serviceuser" && (
        <div className="add-comment">
          <h3>افزودن نظر</h3>
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="نظر خود را بنویسید..."
          />
          <button onClick={handleAddComment}>ارسال نظر</button>
        </div>
      )}

      {/* Comments list */}
      {location.comments && location.comments.length > 0 ? (
        <div className="comments">
          <h3>نظرات:</h3>
          <ul>
            {location.comments.map((comment) => (
              <li key={comment.id}>
                <p>
                  <strong>{comment.user}</strong>: {comment.text}
                </p>
                <small>{new Date(comment.created_at).toLocaleString()}</small>

                {/* Replies */}
                {comment.replies && comment.replies.length > 0 && (
                  <ul style={{ marginLeft: "20px" }}>
                    {comment.replies.map((reply) => (
                      <li key={reply.id}>
                        <p>
                          <strong>{reply.user}</strong>: {reply.text}
                        </p>
                        <small>
                          {new Date(reply.created_at).toLocaleString()}
                        </small>
                      </li>
                    ))}
                  </ul>
                )}

                {/* Reply form visible only for provider */}
                {currentUserType === "serviceprovider" && (
                  <div className="reply-form" style={{ marginTop: "10px" }}>
                    <textarea
                      value={replyText[comment.id] || ""}
                      onChange={(e) =>
                        setReplyText((prev) => ({
                          ...prev,
                          [comment.id]: e.target.value,
                        }))
                      }
                      placeholder="پاسخ مدیر..."
                    />
                    <button onClick={() => handleReply(comment.id)}>
                      ارسال پاسخ
                    </button>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p>هنوز نظری ثبت نشده است.</p>
      )}
    </div>
    </>
  );
};

export default LocationPage;
