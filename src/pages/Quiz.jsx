
import { useState } from "react";
import quizQuestions from "../data/quizQuestions";
import Engagement from "../components/Engagement";

export default function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const question = quizQuestions[currentQuestion];

  const handleNext = () => {
    if (selectedAnswer === null) return;

    if (selectedAnswer === question.answer) {
      setScore(score + 1);
    }

    if (currentQuestion === quizQuestions.length - 1) {
      setFinished(true);
    } else {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setScore(0);
    setFinished(false);
  };

  return (
    <>
      <style>{`
        .quiz-page {
          min-height: 80vh;
          padding: 55px 7%;
          background: #f1f6fb;
        }

        .quiz-heading {
          text-align: center;
          color: #123c69;
          margin-bottom: 30px;
        }

        .quiz-heading h1 {
          font-size: 35px;
          margin-bottom: 10px;
        }

        .quiz-heading p {
          color: #64748b;
        }

        .quiz-box {
          max-width: 750px;
          margin: auto;
          padding: 35px;
          background: white;
          border-radius: 16px;
          box-shadow: 0 5px 20px rgba(0,0,0,0.06);
        }

        .quiz-progress {
          color: #168aad;
          font-weight: 700;
          margin-bottom: 20px;
        }

        .quiz-question {
          color: #123c69;
          font-size: 23px;
          margin-bottom: 25px;
        }

        .quiz-option {
          display: block;
          width: 100%;
          text-align: left;
          padding: 15px;
          margin-bottom: 12px;
          background: #f1f6fb;
          border: 2px solid transparent;
          border-radius: 9px;
          cursor: pointer;
          color: #334155;
          font-size: 15px;
        }

        .quiz-option.selected {
          border-color: #168aad;
          background: #e1f5fb;
        }

        .quiz-next {
          padding: 13px 28px;
          margin-top: 15px;
          background: #168aad;
          color: white;
          border: none;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
        }

        .quiz-next:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .quiz-result {
          text-align: center;
          color: #123c69;
        }

        .quiz-result h2 {
          font-size: 30px;
          margin-bottom: 15px;
        }

        .quiz-score {
          font-size: 45px;
          font-weight: 800;
          color: #168aad;
          margin: 20px 0;
        }

        @media(max-width: 550px) {
          .quiz-box {
            padding: 22px;
          }

          .quiz-heading h1 {
            font-size: 28px;
          }

          .quiz-question {
            font-size: 19px;
          }
        }
      `}</style>

      <main className="quiz-page">
        <header className="quiz-heading">
          <h1>Test Your Knowledge</h1>
          <p>Answer these 5 questions about Data Locality.</p>
        </header>

        <section className="quiz-box">
          {!finished ? (
            <>
              <div className="quiz-progress">
                Question {currentQuestion + 1} of {quizQuestions.length}
              </div>

              <h2 className="quiz-question">
                {question.question}
              </h2>

              {question.options.map((option, index) => (
                <button
                  key={index}
                  className={`quiz-option ${
                    selectedAnswer === index ? "selected" : ""
                  }`}
                  onClick={() => setSelectedAnswer(index)}
                >
                  {String.fromCharCode(65 + index)}. {option}
                </button>
              ))}

              <button
                className="quiz-next"
                onClick={handleNext}
                disabled={selectedAnswer === null}
              >
                {currentQuestion === quizQuestions.length - 1
                  ? "Finish Quiz"
                  : "Next Question"}
              </button>
            </>
          ) : (
            <div className="quiz-result">
              <h2>Quiz Completed!</h2>
              <p>Your final score is:</p>

              <div className="quiz-score">
                {score} / {quizQuestions.length}
              </div>

              <p>
                {score === 5
                  ? "Excellent! You understood Data Locality very well."
                  : "Good effort! Keep learning and try again."}
              </p>

              <button className="quiz-next" onClick={restartQuiz}>
                Try Again
              </button>
            </div>
          )}
        </section>

        <Engagement />
      </main>
    </>
  );
}
