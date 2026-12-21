
export default function Applications() {
  const applications = [
    {
      icon: "🐘",
      title: "Hadoop",
      description:
        "Hadoop uses data locality in distributed processing. Its processing framework can schedule tasks close to the computers storing the required data.",
      example: "Example: Processing large datasets using HDFS and MapReduce."
    },
    {
      icon: "☁️",
      title: "Cloud Computing",
      description:
        "Cloud platforms use data locality to reduce unnecessary data movement between storage and computing resources.",
      example: "Example: Processing files close to cloud storage."
    },
    {
      icon: "🗄️",
      title: "Database Systems",
      description:
        "Databases use locality to access frequently required data efficiently and reduce unnecessary storage access.",
      example: "Example: Database caching and index-based access."
    },
    {
      icon: "🤖",
      title: "Artificial Intelligence",
      description:
        "AI systems benefit from efficient data access when processing large datasets for training and prediction.",
      example: "Example: Accessing training data close to computing resources."
    },
    {
      icon: "🧠",
      title: "Machine Learning",
      description:
        "Machine learning workloads can benefit from keeping frequently accessed training data close to processing units.",
      example: "Example: Efficient access to batches of training data."
    },
    {
      icon: "📡",
      title: "Edge Computing",
      description:
        "Edge computing processes information near the devices that generate it, reducing the need to send all data to distant servers.",
      example: "Example: Processing information from smart cameras locally."
    }
  ];

  return (
    <>
      <style>{`
        .applications-page {
          background: #ffffff;
          color: #334155;
        }

        .applications-hero {
          background: linear-gradient(120deg, #eaf6ff, #f5faff);
          padding: 85px 8%;
          text-align: center;
        }

        .applications-hero h1 {
          color: #123c69;
          font-size: clamp(32px, 5vw, 48px);
          margin-bottom: 18px;
        }

        .applications-hero h1 span {
          color: #168aad;
        }

        .applications-hero p {
          max-width: 800px;
          margin: auto;
          line-height: 1.8;
          color: #64748b;
          font-size: 16px;
        }

        .applications-section {
          padding: 70px 8%;
        }

        .applications-heading {
          text-align: center;
          color: #123c69;
          font-size: 32px;
          margin-bottom: 15px;
        }

        .applications-subtitle {
          max-width: 750px;
          text-align: center;
          margin: 0 auto 40px;
          line-height: 1.8;
          color: #64748b;
        }

        .applications-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 25px;
          max-width: 1200px;
          margin: auto;
        }

        .application-card {
          background: #ffffff;
          border: 1px solid #e5edf5;
          border-radius: 17px;
          padding: 30px 25px;
          box-shadow: 0 5px 20px rgba(0,0,0,0.05);
          transition: 0.3s;
        }

        .application-card:hover {
          transform: translateY(-7px);
          box-shadow: 0 12px 25px rgba(0,0,0,0.09);
        }

        .application-icon {
          width: 65px;
          height: 65px;
          display: flex;
          justify-content: center;
          align-items: center;
          background: #eaf6ff;
          border-radius: 15px;
          font-size: 35px;
          margin-bottom: 20px;
        }

        .application-card h3 {
          color: #168aad;
          font-size: 20px;
          margin-bottom: 13px;
        }

        .application-card p {
          color: #64748b;
          font-size: 14px;
          line-height: 1.8;
          margin-bottom: 17px;
        }

        .application-example {
          background: #f0f8ff;
          padding: 13px;
          border-radius: 9px;
          color: #315a7d;
          font-size: 13px;
          line-height: 1.7;
        }

        .applications-bottom {
          padding: 60px 8%;
          text-align: center;
          background: #123c69;
          color: white;
        }

        .applications-bottom h2 {
          font-size: 30px;
          margin-bottom: 15px;
        }

        .applications-bottom p {
          max-width: 750px;
          margin: auto;
          color: #dbeafe;
          line-height: 1.8;
        }

        @media(max-width: 950px) {
          .applications-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media(max-width: 600px) {
          .applications-grid {
            grid-template-columns: 1fr;
          }

          .applications-heading {
            font-size: 26px;
          }
        }
      `}</style>

      <main className="applications-page">

        <section className="applications-hero">
          <h1>
            Applications of <span>Data Locality</span>
          </h1>

          <p>
            Data locality plays an important role in
            modern technologies. It helps systems process
            information efficiently by keeping computation
            close to data.
          </p>
        </section>

        <section className="applications-section">
          <h2 className="applications-heading">
            Where Is Data Locality Used?
          </h2>

          <p className="applications-subtitle">
            Explore six important technologies that
            use or benefit from data locality principles.
          </p>

          <div className="applications-grid">
            {applications.map((item, index) => (
              <div className="application-card" key={index}>
                <div className="application-icon">
                  {item.icon}
                </div>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <div className="application-example">
                  <strong>{item.example}</strong>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="applications-bottom">
          <h2>Why Is Data Locality Important?</h2>

          <p>
            From Big Data processing to cloud computing,
            data locality helps reduce unnecessary data
            movement, improve efficiency and support
            modern distributed applications.
          </p>
        </section>

      </main>
    </>
  );
}
