
import { Link } from "react-router-dom";
import DataFlow from "../components/DataFlow";

export default function Home() {
  return (
    <>
      <style>{`
        .home-page {
          color: #243b53;
          background: #ffffff;
        }

        .hero {
          min-height: 530px;
          padding: 85px 8%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 40px;
          background: linear-gradient(120deg, #eaf6ff, #f5faff);
        }

        .hero-content {
          max-width: 650px;
        }

        .hero-tag {
          display: inline-block;
          background: #d7efff;
          color: #0878a5;
          padding: 9px 17px;
          border-radius: 30px;
          font-size: 13px;
          font-weight: 700;
          margin-bottom: 20px;
        }

        .hero h1 {
          font-size: clamp(36px, 5vw, 58px);
          line-height: 1.15;
          color: #123c69;
          margin-bottom: 22px;
        }

        .hero h1 span {
          color: #168aad;
        }

        .hero p {
          font-size: 17px;
          line-height: 1.8;
          color: #52677d;
          margin-bottom: 28px;
        }

        .hero-buttons {
          display: flex;
          flex-wrap: wrap;
          gap: 15px;
        }

        .hero-btn {
          display: inline-block;
          padding: 14px 25px;
          border-radius: 9px;
          text-decoration: none;
          font-weight: 700;
          transition: 0.3s;
        }

        .primary-btn {
          background: #168aad;
          color: white;
        }

        .primary-btn:hover {
          background: #126b89;
          transform: translateY(-3px);
        }

        .secondary-btn {
          border: 2px solid #168aad;
          color: #168aad;
        }

        .secondary-btn:hover {
          background: #168aad;
          color: white;
        }

        .hero-visual {
          width: 380px;
          min-width: 280px;
          height: 330px;
          border-radius: 25px;
          background: linear-gradient(145deg, #123c69, #168aad);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          text-align: center;
          box-shadow: 0 20px 45px rgba(18,60,105,0.2);
          padding: 25px;
        }

        .hero-visual-icon {
          font-size: 95px;
        }

        .hero-visual h2 {
          margin-top: 15px;
          font-size: 23px;
        }

        .hero-visual p {
          color: #dbeafe;
          font-size: 14px;
          margin-top: 8px;
          margin-bottom: 0;
        }

        .content-section {
          padding: 75px 8%;
          text-align: center;
        }

        .section-title {
          color: #123c69;
          font-size: 34px;
          margin-bottom: 18px;
        }

        .section-description {
          color: #64748b;
          max-width: 800px;
          margin: 0 auto 35px;
          font-size: 16px;
          line-height: 1.8;
        }

        .definition-box {
          max-width: 950px;
          margin: auto;
          padding: 35px;
          border-left: 5px solid #168aad;
          border-radius: 12px;
          background: #f0f8ff;
          text-align: left;
          line-height: 1.9;
          color: #475569;
          font-size: 16px;
        }

        .benefit-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 25px;
          max-width: 1000px;
          margin: 40px auto 0;
          text-align: left;
        }

        .benefit-card {
          padding: 30px;
          border-radius: 15px;
          background: #ffffff;
          box-shadow: 0 5px 22px rgba(0,0,0,0.06);
          border: 1px solid #e7eef5;
        }

        .benefit-card h3 {
          font-size: 21px;
          margin-bottom: 18px;
          color: #168aad;
        }

        .benefit-card ul {
          padding-left: 20px;
          color: #64748b;
          line-height: 2.1;
        }

        .home-cta {
          padding: 65px 8%;
          background: #123c69;
          color: white;
          text-align: center;
        }

        .home-cta h2 {
          font-size: 30px;
          margin-bottom: 15px;
        }

        .home-cta p {
          color: #dbeafe;
          margin-bottom: 25px;
          line-height: 1.7;
        }

        @media(max-width: 800px) {
          .hero {
            flex-direction: column;
            text-align: center;
          }

          .hero-buttons {
            justify-content: center;
          }

          .hero-visual {
            width: 100%;
            max-width: 380px;
          }
        }

        @media(max-width: 600px) {
          .benefit-grid {
            grid-template-columns: 1fr;
          }

          .section-title {
            font-size: 27px;
          }
        }
      `}</style>

      <main className="home-page">

        <section className="hero">
          <div className="hero-content">
            <span className="hero-tag">
              UNDERSTANDING MODERN DATA TECHNOLOGY
            </span>

            <h1>
              Bringing Computing <span>Closer to Data</span>
            </h1>

            <p>
              Data locality is an important concept in modern
              computing. It focuses on processing data near
              where it is stored instead of moving large
              amounts of data across networks.
            </p>

            <div className="hero-buttons">
              <Link to="/working" className="hero-btn primary-btn">
                Explore How It Works →
              </Link>

              <Link to="/quiz" className="hero-btn secondary-btn">
                Test Your Knowledge
              </Link>
            </div>
          </div>

          <div className="hero-visual">
            <div>
              <div className="hero-visual-icon">🌐</div>
              <h2>Data Locality</h2>
              <p>Process Data Where It Lives</p>
            </div>
          </div>
        </section>

        <section className="content-section">
          <h2 className="section-title">
            What is Data Locality?
          </h2>

          <p className="section-description">
            Data locality is a computing principle that
            improves efficiency by reducing unnecessary
            movement of data.
          </p>

          <div className="definition-box">
            <strong>Definition:</strong> Data locality refers
            to the practice of processing or accessing data
            close to its storage location. Instead of
            transferring large datasets to a distant
            processing system, computation is performed
            near the data whenever possible.

            <br /><br />

            This approach helps reduce network traffic,
            improve processing performance and use system
            resources efficiently.
          </div>
        </section>

        <DataFlow />

        <section className="content-section">
          <h2 className="section-title">
            Advantages and Disadvantages
          </h2>

          <p className="section-description">
            Data locality provides several benefits, but
            it also has some limitations.
          </p>

          <div className="benefit-grid">
            <div className="benefit-card">
              <h3>✓ Advantages</h3>
              <ul>
                <li>Reduces network traffic.</li>
                <li>Improves data processing performance.</li>
                <li>Reduces unnecessary data transfer.</li>
                <li>Uses computing resources efficiently.</li>
                <li>Can reduce data transfer costs.</li>
              </ul>
            </div>

            <div className="benefit-card">
              <h3>✕ Disadvantages</h3>
              <ul>
                <li>Requires careful data management.</li>
                <li>May create uneven workload distribution.</li>
                <li>Distributed systems can be complex.</li>
                <li>Data availability can be challenging.</li>
                <li>Moving processing tasks requires coordination.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="home-cta">
          <h2>Ready to Explore Data Locality?</h2>
          <p>
            Learn about real-world applications and
            test your knowledge with our interactive quiz.
          </p>

          <Link to="/applications" className="hero-btn primary-btn">
            Explore Applications →
          </Link>
        </section>

      </main>
    </>
  );
}
