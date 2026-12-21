
export default function Footer() {
  return (
    <>
      <style>{`
        .site-footer {
          background: #102d4f;
          color: #ffffff;
          padding: 45px 7% 30px;
          text-align: center;
        }

        .footer-title {
          font-size: 25px;
          font-weight: 800;
          margin-bottom: 12px;
        }

        .footer-title span {
          color: #38bdf8;
        }

        .footer-description {
          color: #cbd5e1;
          font-size: 14px;
          max-width: 550px;
          margin: 0 auto 22px;
          line-height: 1.7;
        }

        .footer-links {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 25px;
          margin-bottom: 22px;
        }

        .footer-links a {
          color: #e2e8f0;
          text-decoration: none;
          font-size: 14px;
        }

        .footer-links a:hover {
          color: #38bdf8;
        }

        .footer-bottom {
          border-top: 1px solid #36516e;
          padding-top: 18px;
          color: #94a3b8;
          font-size: 13px;
        }
      `}</style>

      <footer className="site-footer">
        <h2 className="footer-title">
          Data<span>Locality</span>
        </h2>

        <p className="footer-description">
          Discover how data locality improves performance,
          reduces network traffic and makes data processing
          more efficient.
        </p>

        <div className="footer-links">
          <a href="/">Home</a>
          <a href="/working">How It Works</a>
          <a href="/applications">Applications</a>
          <a href="/quiz">Quiz</a>
        </div>

        <div className="footer-bottom">
          Learn • Explore • Understand Data Locality
        </div>
      </footer>
    </>
  );
}

