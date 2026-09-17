import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Layout/Header1";
import Footer from "../components/Layout/Footer";
import locationService from "../services/locationService";
import { getFriendlyErrorMessage } from "../services/apiClient";
import "../styles/rankingTable.css";

const numberFormatter = new Intl.NumberFormat("fa-IR");

const formatNumber = (value) => numberFormatter.format(Number(value) || 0);

const formatRating = (value) => {
  const rating = Number(value);
  return Number.isFinite(rating) ? rating.toFixed(1) : "۰.۰";
};

const rankClass = (rank) => {
  if (rank === 1) return "ranking-gold";
  if (rank === 2) return "ranking-silver";
  if (rank === 3) return "ranking-bronze";
  return "";
};

const RankingTable = () => {
  const navigate = useNavigate();
  const [rankings, setRankings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    let isMounted = true;

    const loadRankings = async () => {
      try {
        setLoading(true);
        setErrorMessage("");
        const data = await locationService.getProviderRankings();

        if (isMounted) {
          setRankings(data);
        }
      } catch (error) {
        if (!isMounted) return;

        if (error?.status === 401) {
          navigate("/login?next=%2Ftable", { replace: true });
          return;
        }

        setErrorMessage(
          getFriendlyErrorMessage(
            error,
            "دریافت جدول رتبه‌بندی انجام نشد. لطفاً دوباره تلاش کنید."
          )
        );
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadRankings();

    return () => {
      isMounted = false;
    };
  }, [navigate]);

  const topRankings = rankings.slice(0, 3);

  return (
    <div className="ranking-page">
      <Header />

      <main className="ranking-container">
        <section className="ranking-hero-card">
          <div className="ranking-hero-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path
                d="M8 21h8M12 17v4M5 4h14v8a7 7 0 0 1-14 0V4Z"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M5 7H3a1 1 0 0 0-1 1v1a5 5 0 0 0 5 5M19 7h2a1 1 0 0 1 1 1v1a5 5 0 0 1-5 5"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div>
            <span className="ranking-eyebrow">جامعه ارائه‌دهندگان خدمات</span>
            <h1>جدول رتبه‌بندی</h1>
            <p>
              جایگاه ارائه‌دهندگان بر اساس میانگین امتیاز، تعداد لوکیشن‌ها و
              نظرات ثبت‌شده.
            </p>
          </div>
          <button
            type="button"
            className="ranking-back-button"
            onClick={() => navigate("/home1")}
          >
            بازگشت به داشبورد
          </button>
        </section>

        {loading ? (
          <section className="ranking-state-card" aria-live="polite">
            <span className="ranking-spinner" aria-hidden="true" />
            <p>در حال دریافت جدول رتبه‌بندی...</p>
          </section>
        ) : errorMessage ? (
          <section className="ranking-state-card ranking-error-card" role="alert">
            <div className="ranking-state-icon" aria-hidden="true">!</div>
            <h2>بارگذاری جدول ممکن نشد</h2>
            <p>{errorMessage}</p>
            <button
              type="button"
              className="ranking-retry-button"
              onClick={() => window.location.reload()}
            >
              تلاش دوباره
            </button>
          </section>
        ) : rankings.length === 0 ? (
          <section className="ranking-state-card">
            <div className="ranking-state-icon" aria-hidden="true">—</div>
            <h2>هنوز داده‌ای برای رتبه‌بندی وجود ندارد</h2>
            <p>به‌محض ثبت اطلاعات ارائه‌دهندگان، جدول در این بخش نمایش داده می‌شود.</p>
          </section>
        ) : (
          <>
            <section className="ranking-podium" aria-label="سه رتبه اول">
              {topRankings.map((item) => (
                <article
                  className={`ranking-podium-card ${rankClass(item.rank)}`}
                  key={item.rank}
                >
                  <div className="ranking-podium-rank">{item.rank}</div>
                  <div className="ranking-podium-medal" aria-hidden="true">
                    {item.rank === 1 ? "★" : item.rank === 2 ? "◆" : "●"}
                  </div>
                  <h2>{item.name}</h2>
                  {item.isCurrentUser && <span className="ranking-you-badge">شما</span>}
                  <strong>{formatRating(item.rating)}</strong>
                  <span>امتیاز میانگین</span>
                </article>
              ))}
            </section>

            <section className="ranking-table-card">
              <div className="ranking-table-heading">
                <div>
                  <span className="ranking-eyebrow">به‌روزرسانی‌شده از اطلاعات سامانه</span>
                  <h2>عملکرد ارائه‌دهندگان</h2>
                </div>
                <span className="ranking-count">
                  {formatNumber(rankings.length)} ارائه‌دهنده
                </span>
              </div>

              <div className="ranking-table-scroll">
                <table>
                  <thead>
                    <tr>
                      <th scope="col">رتبه</th>
                      <th scope="col">ارائه‌دهنده</th>
                      <th scope="col">امتیاز</th>
                      <th scope="col">لوکیشن‌ها</th>
                      <th scope="col">نظرات</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rankings.map((item) => (
                      <tr
                        key={`${item.rank}-${item.name}`}
                        className={item.isCurrentUser ? "ranking-current-row" : ""}
                      >
                        <td>
                          <span className={`ranking-number ${rankClass(item.rank)}`}>
                            {formatNumber(item.rank)}
                          </span>
                        </td>
                        <th scope="row">
                          <div className="ranking-provider-cell">
                            <span className="ranking-provider-avatar" aria-hidden="true">
                              {String(item.name || "؟").charAt(0)}
                            </span>
                            <span>{item.name || "بدون نام"}</span>
                            {item.isCurrentUser && (
                              <span className="ranking-you-badge">شما</span>
                            )}
                          </div>
                        </th>
                        <td>
                          <span className="ranking-rating-value">★ {formatRating(item.rating)}</span>
                        </td>
                        <td>{formatNumber(item.locations)}</td>
                        <td>{formatNumber(item.reviews)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default RankingTable;
