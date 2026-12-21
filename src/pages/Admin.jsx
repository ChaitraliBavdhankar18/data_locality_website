
import { useEffect, useState } from "react";

const emptyStats = {
  visitors: 0,
  likes: 0,
  shares: 0,
  averageRating: "—",
  totalRatings: 0
};

export default function Admin() {
  const [stats, setStats] = useState(emptyStats);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadStatistics = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/stats");
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Could not load statistics.");
      }

      setStats(data);
    } catch (err) {
      setError(err.message || "Unable to connect to database.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;

    const fetchStatistics = async () => {
      try {
        const response = await fetch("/api/stats");
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Could not load statistics.");
        }

        if (active) {
          setStats(data);
          setError("");
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Unable to connect to database.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchStatistics();

    return () => {
      active = false;
    };
  }, []);

  const cards = [
    {
      title: "Total Visitors",
      value: stats.visitors,
      icon: "👥",
      color: "#168aad",
      description: "Total visits recorded on the website"
    },
    {
      title: "Total Likes",
      value: stats.likes,
      icon: "❤️",
      color: "#e85d75",
      description: "Total likes from website visitors"
    },
    {
      title: "Total Shares",
      value: stats.shares,
      icon: "🔗",
      color: "#7c63d8",
      description: "Total shares recorded"
    },
    {
      title: "Average Rating",
      value: stats.averageRating,
      icon: "⭐",
      color: "#e5a000",
      description: `${stats.totalRatings} ratings recorded`
    }
  ];

  return (
    <>
      <style>{`
        .admin-page {
          min-height: 85vh;
          padding: 55px 7%;
          background: #f1f6fb;
        }

        .admin-header {
          margin-bottom: 35px;
        }

        .admin-header h1 {
          color: #123c69;
          font-size: 34px;
          margin-bottom: 10px;
        }

        .admin-header p {
          color: #64748b;
          line-height: 1.7;
        }

        .admin-status {
          display: inline-block;
          margin-top: 15px;
          padding: 8px 14px;
          border-radius: 7px;
          background: #e0f7e9;
          color: #187443;
          font-size: 13px;
          font-weight: 600;
        }

        .admin-status.error {
          background: #fee2e2;
          color: #b91c1c;
        }

        .admin-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 22px;
        }

        .admin-card {
          background: white;
          padding: 25px;
          border-radius: 15px;
          box-shadow: 0 5px 20px rgba(0,0,0,0.05);
          border: 1px solid #e5edf5;
          transition: 0.3s;
        }

        .admin-card:hover {
          transform: translateY(-5px);
        }

        .admin-card-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 22px;
        }

        .admin-card-title {
          color: #64748b;
          font-size: 14px;
          font-weight: 600;
        }

        .admin-card-icon {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 24px;
        }

        .admin-card-value {
          font-size: 34px;
          font-weight: 800;
          color: #123c69;
          margin-bottom: 8px;
        }

        .admin-card-description {
          font-size: 12px;
          color: #94a3b8;
          line-height: 1.6;
        }

        .admin-info {
          margin-top: 35px;
          padding: 25px;
          background: white;
          border-radius: 14px;
          border: 1px solid #e5edf5;
        }

        .admin-info h2 {
          color: #123c69;
          font-size: 20px;
          margin-bottom: 12px;
        }

        .admin-info p {
          color: #64748b;
          font-size: 14px;
          line-height: 1.8;
        }

        .admin-refresh {
          margin-top: 20px;
          padding: 12px 22px;
          border: none;
          background: #168aad;
          color: white;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
        }

        .admin-refresh:hover {
          background: #126b89;
        }

        .admin-refresh:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        @media(max-width: 950px) {
          .admin-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media(max-width: 550px) {
          .admin-grid {
            grid-template-columns: 1fr;
          }

          .admin-header h1 {
            font-size: 27px;
          }
        }
      `}</style>

      <main className="admin-page">
        <header className="admin-header">
          <h1>Admin Dashboard</h1>

          <p>
            Monitor website activity and user ratings.
          </p>

          <span className={`admin-status ${error ? "error" : ""}`}>
            {loading
              ? "Loading database statistics..."
              : error
                ? "Database connection error"
                : "Connected to Prisma Postgres"}
          </span>
        </header>

        <section className="admin-grid">
          {cards.map((card) => (
            <div className="admin-card" key={card.title}>
              <div className="admin-card-top">
                <span className="admin-card-title">
                  {card.title}
                </span>

                <div
                  className="admin-card-icon"
                  style={{
                    background: `${card.color}18`,
                    color: card.color
                  }}
                >
                  {card.icon}
                </div>
              </div>

              <h2 className="admin-card-value">
                {loading ? "..." : card.value}
              </h2>

              <p className="admin-card-description">
                {card.description}
              </p>
            </div>
          ))}
        </section>

        <section className="admin-info">
          <h2>Website Analytics</h2>

          <p>
            These statistics are stored in the shared
            Prisma Postgres database and can be accessed
            across different browsers and devices.
          </p>

          {error && (
            <p style={{ color: "#b91c1c", marginTop: "10px" }}>
              {error}
            </p>
          )}

          <button
            className="admin-refresh"
            onClick={loadStatistics}
            disabled={loading}
          >
            {loading ? "Loading..." : "↻ Refresh Statistics"}
          </button>
        </section>
      </main>
    </>
  );
}
