
export default function Working() {
  const concepts = [
    {
      icon: "💾",
      title: "Data Storage",
      text: "Large datasets are stored in distributed storage systems across multiple computers."
    },
    {
      icon: "📍",
      title: "Data Identification",
      text: "The system identifies the location of the required data before assigning a processing task."
    },
    {
      icon: "⚙️",
      title: "Task Scheduling",
      text: "The processing task is assigned to a computer that stores the required data or is located nearby."
    },
    {
      icon: "📊",
      title: "Data Processing",
      text: "The computer processes the data locally and produces the required result."
    }
  ];

  return (
    <>
      <style>{`
        .working-page {
          background: #ffffff;
          color: #334155;
        }

        .working-hero {
          padding: 80px 8%;
          background: linear-gradient(120deg, #eaf6ff, #f4faff);
          text-align: center;
        }

        .working-hero h1 {
          color: #123c69;
          font-size: clamp(32px, 5vw, 48px);
          margin-bottom: 18px;
        }

        .working-hero h1 span {
          color: #168aad;
        }

        .working-hero p {
          max-width: 780px;
          margin: auto;
          line-height: 1.8;
          color: #64748b;
          font-size: 16px;
        }

        .working-section {
          padding: 65px 8%;
        }

        .working-title {
          text-align: center;
          color: #123c69;
          font-size: 30px;
          margin-bottom: 18px;
        }

        .working-intro {
          text-align: center;
          max-width: 800px;
          margin: 0 auto 40px;
          color: #64748b;
          line-height: 1.8;
        }

        .concept-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 22px;
          max-width: 1050px;
          margin: auto;
        }

        .concept-card {
          background: #f7fbff;
          border: 1px solid #e1edf7;
          border-radius: 15px;
          padding: 28px;
          transition: 0.3s;
        }

        .concept-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 22px rgba(0,0,0,0.07);
        }

        .concept-card .icon {
          font-size: 35px;
          margin-bottom: 15px;
        }

        .concept-card h3 {
          color: #168aad;
          margin-bottom: 12px;
        }

        .concept-card p {
          color: #64748b;
          line-height: 1.8;
          font-size: 14px;
        }

        .comparison-section {
          background: #f1f7fc;
          padding: 65px 8%;
        }

        .comparison-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 25px;
          max-width: 1000px;
          margin: 35px auto 0;
        }

        .comparison-card {
          background: white;
          border-radius: 15px;
          padding: 30px;
          box-shadow: 0 5px 18px rgba(0,0,0,0.05);
        }

        .comparison-card h3 {
          color: #168aad;
          margin-bottom: 15px;
        }

        .comparison-card p {
          color: #64748b;
          line-height: 1.8;
        }

        .bigdata-example {
          max-width: 1000px;
          margin: auto;
          padding: 35px;
          background: #f0f8ff;
          border-radius: 16px;
          border-left: 5px solid #168aad;
        }

        .bigdata-example h3 {
          color: #123c69;
          margin-bottom: 15px;
        }

        .bigdata-example p {
          color: #64748b;
          line-height: 1.9;
          margin-bottom: 12px;
        }

        @media(max-width: 700px) {
          .concept-grid,
          .comparison-grid {
            grid-template-columns: 1fr;
          }

          .working-title {
            font-size: 25px;
          }
        }
      `}</style>

      <main className="working-page">

        <section className="working-hero">
          <h1>
            How Does <span>Data Locality</span> Work?
          </h1>

          <p>
            Data locality works by bringing computation
            closer to the location of stored data. It
            reduces unnecessary data movement and helps
            distributed systems work efficiently.
          </p>
        </section>

        <section className="working-section">
          <h2 className="working-title">
            Step-by-Step Working
          </h2>

          <p className="working-intro">
            The system follows a sequence of steps to
            identify, access and process data efficiently.
          </p>

          <div className="concept-grid">
            {concepts.map((item, index) => (
              <div className="concept-card" key={index}>
                <div className="icon">{item.icon}</div>
                <h3>{index + 1}. {item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="comparison-section">
          <h2 className="working-title">
            Data Movement vs Computation Movement
          </h2>

          <p className="working-intro">
            Data locality generally prefers moving
            computation close to the data rather than
            transferring large datasets over a network.
          </p>

          <div className="comparison-grid">
            <div className="comparison-card">
              <h3>📤 Moving Data</h3>
              <p>
                Data is transferred from its storage
                location to a distant computer for
                processing. This can require significant
                network bandwidth and time.
              </p>
            </div>

            <div className="comparison-card">
              <h3>⚙️ Moving Computation</h3>
              <p>
                The processing task is sent to a computer
                close to the stored data. This can reduce
                data transfer and improve efficiency.
              </p>
            </div>
          </div>
        </section>

        <section className="working-section">
          <h2 className="working-title">
            Data Locality and Big Data
          </h2>

          <p className="working-intro">
            Big Data systems handle extremely large
            datasets. Processing data near its storage
            location can help improve their performance.
          </p>

          <div className="bigdata-example">
            <h3>Example: Big Data Processing</h3>

            <p>
              Imagine a company storing millions of customer
              records across multiple computers.
            </p>

            <p>
              When the company wants to analyse these
              records, the system can assign processing
              tasks to computers that already store the
              required data.
            </p>

            <p>
              Each computer processes its local data and
              sends a smaller result for combining.
            </p>

            <strong>
              Result: Less unnecessary data transfer and
              more efficient distributed processing.
            </strong>
          </div>
        </section>

      </main>
    </>
  );
}
