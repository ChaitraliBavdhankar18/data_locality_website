
export default function StatCard({ title, value, icon, color, description }) {
  return (
    <>
      <style>{`
        .stat-card {
          background: #ffffff;
          padding: 25px;
          border-radius: 16px;
          box-shadow: 0 5px 20px rgba(0,0,0,0.06);
          border: 1px solid #e8eef5;
          transition: 0.3s;
          min-width: 0;
        }

        .stat-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 25px rgba(0,0,0,0.10);
        }

        .stat-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 20px;
        }

        .stat-icon {
          width: 50px;
          height: 50px;
          border-radius: 13px;
          display: flex;
          justify-content: center;
          align-items: center;
          font-size: 25px;
        }

        .stat-label {
          color: #64748b;
          font-size: 14px;
          font-weight: 600;
        }

        .stat-value {
          color: #123c69;
          font-size: 32px;
          font-weight: 800;
          margin: 8px 0;
        }

        .stat-description {
          color: #94a3b8;
          font-size: 12px;
        }
      `}</style>

      <div className="stat-card">
        <div className="stat-card-top">
          <span className="stat-label">{title}</span>

          <div
            className="stat-icon"
            style={{
              background: `${color || "#168aad"}18`,
              color: color || "#168aad"
            }}
          >
            {icon}
          </div>
        </div>

        <h2 className="stat-value">{value ?? "—"}</h2>

        <p className="stat-description">
          {description || "Website statistics"}
        </p>
      </div>
    </>
  );
}
