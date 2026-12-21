
export default function DataFlow() {
  const steps = [
    {
      icon: "📦",
      title: "Data Storage",
      description: "Data is stored on a server or distributed storage system."
    },
    {
      icon: "🔍",
      title: "Data Location",
      description: "The system identifies where the required data is located."
    },
    {
      icon: "⚙️",
      title: "Local Processing",
      description: "Processing tasks are sent close to where the data is stored."
    },
    {
      icon: "📊",
      title: "Result",
      description: "Processed results are delivered to the user or application."
    }
  ];

  return (
    <>
      <style>{`
        .dataflow-section {
          padding: 55px 6%;
          background: #f1f7fc;
          text-align: center;
        }

        .dataflow-heading {
          color: #123c69;
          font-size: 30px;
          margin-bottom: 12px;
        }

        .dataflow-subtitle {
          color: #64748b;
          margin-bottom: 40px;
          line-height: 1.6;
        }

        .dataflow-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
          max-width: 1200px;
          margin: auto;
        }

        .dataflow-card {
          background: white;
          padding: 28px 18px;
          border-radius: 16px;
          border: 1px solid #e2eaf2;
          box-shadow: 0 5px 18px rgba(0,0,0,0.05);
          position: relative;
        }

        .dataflow-icon {
          font-size: 38px;
          margin-bottom: 15px;
        }

        .dataflow-card h3 {
          color: #168aad;
          font-size: 18px;
          margin-bottom: 12px;
        }

        .dataflow-card p {
          color: #64748b;
          font-size: 14px;
          line-height: 1.7;
        }

        @media(max-width: 900px) {
          .dataflow-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media(max-width: 550px) {
          .dataflow-grid {
            grid-template-columns: 1fr;
          }

          .dataflow-heading {
            font-size: 25px;
          }
        }
      `}</style>

      <section className="dataflow-section">
        <h2 className="dataflow-heading">
          How Data Locality Works
        </h2>

        <p className="dataflow-subtitle">
          Understand the journey of data from storage to processing.
        </p>

        <div className="dataflow-grid">
          {steps.map((step, index) => (
            <div className="dataflow-card" key={index}>
              <div className="dataflow-icon">{step.icon}</div>
              <h3>{index + 1}. {step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
