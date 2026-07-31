import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../components/Layout/Footer";
import "../styles/aboutus.css";
import locationService from "../services/locationService";
import Header from "../components/Layout/Header";
import Header1 from "../components/Layout/Header1";

const AboutUs = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  
  /* Front-end access is intentionally unrestricted.
  useEffect(() => {
    const checkProviderAccess = async () => {
      try {
        await locationService.validateUser();
        setLoading(true);

        const user_type = localStorage.getItem("user_type");
        if (user_type != "serviceuser" && user_type != "serviceprovider") {
          navigate("/landing");
          return;
        }
      } catch (error) {
        setErrorMessage(error.message || "شما دسترسی به این بخش ندارید");
        navigate("/landing");
      } finally {
        setLoading(false);
      }
    };

    checkProviderAccess();
  }, [navigate]); */
  const usertype = localStorage.getItem("user_type");

  return (
    <>
    {usertype !== "serviceprovider" && <Header />}
    {usertype === "serviceprovider" && <Header1 />}

    <div className="aboutus-page">
      <main className="aboutus-main">
        {/* Hero Section */}
        <section className="aboutus-hero">
          <div className="hero-content">
            <h1 className="hero-title">درباره ما</h1>
            <p className="hero-subtitle">
              ما اینجاییم تا بهترین تجربه‌ها رو براتون بسازیم
            </p>
          </div>
        </section>

        {/* Story Section */}
        <section className="story-section">
          <div className="story-container">
            <h2 className="section-heading">داستان ما</h2>
            <div className="story-content">
              <p className="story-text">
                ما با یک هدف ساده شروع کردیم: کمک به مردم برای پیدا کردن بهترین
                مکان‌ها و تجربه‌های منحصر به فرد. از یک ایده کوچک تا یک پلتفرم
                بزرگ، همیشه تلاش کردیم که سفرهای شما رو راحت‌تر و لذت‌بخش‌تر
                کنیم.
              </p>
              <p className="story-text">
                امروز با افتخار خدمت‌رسانی به هزاران کاربر، به یکی از معتبرترین
                پلتفرم‌های رزرو و معرفی مکان تبدیل شدیم. هر روز با انگیزه بیشتری
                برای ارائه خدمات بهتر تلاش می‌کنیم.
              </p>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="values-section">
          <h2 className="section-heading">ارزش‌های ما</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3>کیفیت</h3>
              <p>تضمین بهترین کیفیت در هر تجربه‌ای که ارائه می‌دهیم</p>
            </div>

            <div className="value-card">
              <div className="value-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
              </div>
              <h3>تیم‌ورک</h3>
              <p>همکاری و تعامل مثبت برای ساخت بهترین تجربه</p>
            </div>

            <div className="value-card">
              <div className="value-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                  />
                </svg>
              </div>
              <h3>نوآوری</h3>
              <p>استفاده از جدیدترین تکنولوژی‌ها برای راحتی شما</p>
            </div>

            <div className="value-card">
              <div className="value-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
              </div>
              <h3>اعتماد</h3>
              <p>شفافیت و صداقت در تمام فرآیندهای کاری ما</p>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="stats-section">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">۱۰۰۰+</div>
              <div className="stat-label">کاربر فعال</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">۵۰۰+</div>
              <div className="stat-label">مکان ثبت شده</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">۹۵٪</div>
              <div className="stat-label">رضایت مشتریان</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">۲۴/۷</div>
              <div className="stat-label">پشتیبانی</div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="team-section">
          <h2 className="section-heading">تیم ما</h2>
          <p className="team-subtitle">
            افرادی که با تلاش و اشتیاق، این پلتفرم رو می‌سازن
          </p>
          <div className="team-grid">
            <div className="team-member">
              <div className="member-avatar">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
              </div>
              <h4>جواد ثبوتی</h4>
              <p>مدیر عامل</p>
            </div>

            <div className="team-member">
              <div className="member-avatar">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
              </div>
              <h4>سجاد کهولی</h4>
              <p>مدیر محصول</p>
            </div>

            <div className="team-member">
              <div className="member-avatar">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
              </div>
              <h4>شکیلا حبیبی</h4>
              <p>مدیر فنی</p>
            </div>

            <div className="team-member">
              <div className="member-avatar">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
              </div>
              <h4>شکیلا حبیبی</h4>
              <p>مدیر بازاریابی</p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  </>

  );
};

export default AboutUs;
