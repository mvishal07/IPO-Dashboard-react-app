import { useParams, useNavigate } from "react-router-dom";
import { ipoList } from "../ipoList";
import { IoIosArrowBack } from "react-icons/io";
import { FaFileArrowDown } from "react-icons/fa6";
import { useState } from "react";
import "./index.css";

function DetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const ipo = ipoList.find((item) => item.id === id);

  if (!ipo) {
    return <div>IPO not found</div>;
  }

  /* ---------------- ABOUT TEXT ---------------- */
  const aboutText =
    "Lorem ipsum dolor sit amet. Ea reprehenderit quia cum consequuntur deleniti rem odio enim sit corporis. Accusamus eligendi est aut sequi maxime. Aut incidunt adipisci in fuga necessitatibus aut inventore omnis qui corrupti explicabo sit quia reprehenderit nam esse dolorem qui delectus odio et temporibus ratione. Lorem ipsum dolor sit amet. Ea reprehenderit quia cum consequuntur deleniti rem odio enim sit corporis. Accusamus eligendi est aut sequi maxime. Aut incidunt adipisci in fuga necessitatibus aut inventore omnis qui corrupti explicabo sit quia reprehenderit nam esse dolorem qui delectus odio et temporibus ratione. Lorem ipsum dolor sit amet. Ea reprehenderit quia cum consequuntur deleniti rem odio enim sit corporis. Accusamus eligendi est aut sequi maxime.";

  const [isExpanded, setIsExpanded] = useState(false);
  const LIMIT = 250;
  const isLongText = aboutText.length > LIMIT;

  const displayedText =
    isExpanded || !isLongText
      ? aboutText
      : aboutText.slice(0, LIMIT) + "...";

  return (
    <div className="ipo-detail-container">

      <div className="navigation-bar">
        <div className="left-side">
          <button onClick={() => navigate("/")} className="back-btn">
            <IoIosArrowBack />
          </button>

          <div className="company-info">
            <img
              src={ipo.logo}
              alt={ipo.name}
              className="company-logo-detail"
            />
            <div className="company-text-details">
              <h2 className="company-name-detail">{ipo.name}</h2>
              <p className="issue-date-detail">{ipo.dates}</p>
            </div>
          </div>
        </div>

        <div className="right-side">
          <button className="download-button">
            <FaFileArrowDown size={20} />
          </button>
          <button className="apply-button">Apply Now</button>
        </div>
      </div>

      <div className="ipo-card">
        <h3 className="ipo-details-title">IPO details</h3>

        <div className="ipo-details-grid">
          <div className="ipo-detail-item">
            <p className="ipo-detail-label">Issue size</p>
            <p className="ipo-detail-value">{ipo.issueSize}</p>
          </div>

          <div className="ipo-detail-item">
            <p className="ipo-detail-label">Price range</p>
            <p className="ipo-detail-value">{ipo.priceRange}</p>
          </div>

          <div className="ipo-detail-item">
            <p className="ipo-detail-label">Minimum amount</p>
            <p className="ipo-detail-value">{ipo.minInvestment}</p>
          </div>

          <div className="ipo-detail-item">
            <p className="ipo-detail-label">Lot size</p>
            <p className="ipo-detail-value">{ipo.lots}</p>
          </div>

          <div className="ipo-detail-item">
            <p className="ipo-detail-label">Issue dates</p>
            <p className="ipo-detail-value">{ipo.dates}</p>
          </div>

          <div className="ipo-detail-item">
            <p className="ipo-detail-label">Listed on</p>
            <p className="ipo-detail-value">15 Dec 22</p>
          </div>

          <div className="ipo-detail-item">
            <p className="ipo-detail-label">Listed price</p>
            <p className="ipo-detail-value">₹150</p>
          </div>

          <div className="ipo-detail-item">
            <p className="ipo-detail-label">Listing gains</p>
            <p className="ipo-detail-value" style={{ color: "#ef4444" }}>
              ₹10 (10.0%)
            </p>
          </div>
        </div>
      </div>


      <div className="ipo-card">
        <h3 className="ipo-details-title">IPO timeline</h3>

        <div className="timeline">
          {[
            { title: "Bidding starts", date: "12 Dec 2023" },
            { title: "Bidding ends", date: "15 Dec 2023" },
            { title: "Allotment finalisation", date: "18 Dec 2023" },
            { title: "Refund initiation", date: "18 Dec 2023" },
            { title: "Demat transfer", date: "18 Dec 2023" },
            { title: "Listing date", date: "21 Dec 2023" },
          ].map((step, index, arr) => (
            <div className="timeline-step" key={index}>
              <div
                className={`timeline-circle ${
                  index === arr.length - 1 ? "last" : ""
                }`}
              >
                ✓
              </div>
              <p className="timeline-text">{step.title}</p>
              <p className="timeline-date">{step.date}</p>
            </div>
          ))}
        </div>
      </div>


      <div className="ipo-card">
        <h3 className="about-title">About the company</h3>

        <p className="about-text">
          {displayedText}
          {isLongText && (
            <span
              className="read-more-less"
              onClick={() => setIsExpanded(!isExpanded)}
            >
              {isExpanded ? " Read less" : " Read more"}
            </span>
          )}
        </p>
      </div>
    </div>
  );
}

export default DetailPage;
