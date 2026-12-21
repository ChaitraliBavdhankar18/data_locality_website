
import { useState } from "react";
import {
  recordLike,
  recordShare,
  recordRating
} from "../utils/counters";

const WEBSITE_URL = "https://data-locality-react.vercel.app/";

export default function Engagement() {
  const [liked, setLiked] = useState(false);
  const [rating, setRating] = useState(0);
  const [message, setMessage] = useState("");

  const handleLike = async () => {
    if (liked) return;

    const saved = await recordLike();

    if (saved) {
      setLiked(true);
      setMessage("Thank you for liking our website!");
    } else {
      setMessage("Could not save your like. Please try again.");
    }
  };

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: "Data Locality",
          text: "Explore and learn about Data Locality!",
          url: WEBSITE_URL
        });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(WEBSITE_URL);
        setMessage("Website link copied successfully!");
      } else {
        setMessage("Please copy this link manually: " + WEBSITE_URL);
        return;
      }

      const saved = await recordShare();

      setMessage(
        saved
          ? "Thank you for sharing!"
          : "Shared, but could not save the share count."
      );
    } catch (error) {
      if (error.name !== "AbortError") {
        setMessage("Could not share the website. Please try again.");
      }
    }
  };

  const handleRating = async (value) => {
    if (rating !== 0) return;

    const saved = await recordRating(value);

    if (saved) {
      setRating(value);
      setMessage("Thank you for your rating!");
    } else {
      setMessage("Could not save your rating. Please try again.");
    }
  };

  return (
    <>
      <style>{`
        .engagement-section {
          background: #ffffff;
          padding: 35px 25px;
          margin: 35px auto;
          max-width: 850px;
          border-radius: 16px;
          text-align: center;
          box-shadow: 0 5px 20px rgba(0,0,0,0.06);
        }

        .engagement-section h2 {
          color: #123c69;
          margin-bottom: 10px;
          font-size: 25px;
        }

        .engagement-section p {
          color: #64748b;
          margin-bottom: 22px;
        }

        .engagement-buttons {
          display: flex;
          justify-content: center;
          gap: 15px;
          flex-wrap: wrap;
        }

        .engagement-btn {
          padding: 12px 24px;
          border: none;
          border-radius: 9px;
          background: #168aad;
          color: white;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
        }

        .engagement-btn:hover {
          background: #126b89;
        }

        .engagement-btn:disabled {
          opacity: 0.7;
          cursor: default;
        }

        .rating-stars {
          display: flex;
          justify-content: center;
          gap: 8px;
          margin: 20px 0;
        }

        .rating-star {
          border: none;
          background: none;
          font-size: 35px;
          cursor: pointer;
          color: #cbd5e1;
        }

        .rating-star.active {
          color: #f5a623;
        }

        .engagement-message {
          margin-top: 15px;
          color: #16804a;
          font-weight: 600;
          font-size: 14px;
        }
      `}</style>

      <section className="engagement-section">
        <h2>Share Your Experience</h2>

        <p>
          Enjoyed learning about Data Locality?
          Like and share our website!
        </p>

        <div className="engagement-buttons">
          <button
            className="engagement-btn"
            onClick={handleLike}
            disabled={liked}
          >
            {liked ? "❤️ Liked" : "🤍 Like"}
          </button>

          <button
            className="engagement-btn"
            onClick={handleShare}
          >
            🔗 Share Website
          </button>
        </div>

        <h3 style={{ color: "#123c69", marginTop: 30 }}>
          Rate Our Website
        </h3>

        <div className="rating-stars">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              className={`rating-star ${
                star <= rating ? "active" : ""
              }`}
              onClick={() => handleRating(star)}
              disabled={rating !== 0}
              aria-label={`Rate ${star} stars`}
            >
              ★
            </button>
          ))}
        </div>

        <p>
          {rating
            ? `You rated us ${rating} out of 5 stars.`
            : "Select your rating"}
        </p>

        {message && (
          <div className="engagement-message">
            {message}
          </div>
        )}
      </section>
    </>
  );
}
