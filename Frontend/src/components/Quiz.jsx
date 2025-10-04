import React, { useEffect, useState } from "react";
import axios from "axios";
import Result from "./Result";

const Quiz = ({ countQuiz }) => {
  const [quizList, setQuizList] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const [currentQuiz, setCurrentQuiz] = useState(0);
  const [selectedOption, setSelectedOption] = useState("");
  const [userAnswers, setUserAnswers] = useState([]);
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    if (quizList.length > 0) {
      setUserAnswers(Array(quizList.length).fill(null));
      setSelectedOption("");
    }
  }, [quizList]);

  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          "http://127.0.0.1:3000/api/get-list-quiz"
        );
        let quizzes = response.data.ListQuiz;
        const shuffled = quizzes.sort(() => 0.5 - Math.random());
        const selected = shuffled.slice(0, Math.min(countQuiz, quizzes.length));

        setQuizList(selected);
        setError(null);
      } catch (err) {
        console.error("Lỗi khi lấy dữ liệu:", err);
        setError("Không thể tải dữ liệu từ Server");
      } finally {
        setLoading(false);
      }
    };

    fetchQuiz();
  }, [countQuiz]);

  useEffect(() => {
    if (quizList.length === 0 || currentQuiz >= quizList.length) return;

    const currentAnswerIndex = userAnswers[currentQuiz];
    if (currentAnswerIndex !== null && currentAnswerIndex !== undefined) {
      setSelectedOption(quizList[currentQuiz].options[currentAnswerIndex]);
    } else {
      setSelectedOption("");
    }
  }, [currentQuiz, userAnswers, quizList]);

  const handleChangeQuestion = (typeChange) => {
    if (typeChange === "next" && currentQuiz < quizList.length - 1) {
      setCurrentQuiz((prev) => prev + 1);
    } else if (typeChange === "prev" && currentQuiz > 0) {
      setCurrentQuiz((prev) => prev - 1);
    }
  };

  const handleSelectOption = (option, index) => {
    setSelectedOption(option);
    const newUserAnswers = [...userAnswers];
    newUserAnswers[currentQuiz] = index;
    setUserAnswers(newUserAnswers);
  };

  const handleSubmitQuiz = () => {
    setShowResult(true);
  };

  const handleRestartQuiz = () => {
    setCurrentQuiz(0);
    setUserAnswers(Array(quizList.length).fill(null));
    setSelectedOption("");
    setShowResult(false);
  };

  if (loading) return <div className="quiz-loading">Đang tải dữ liệu...</div>;
  if (error) return <div className="quiz-error">{error}</div>;
  if (quizList.length === 0)
    return <div className="quiz-empty">Không có câu hỏi nào!</div>;

  if (showResult) {
    return (
      <Result
        userAnswers={userAnswers}
        quizList={quizList}
        handleRestartQuiz={handleRestartQuiz}
      />
    );
  }

  const currentQuestion = quizList[currentQuiz];
  const isLastQuestion = currentQuiz === quizList.length - 1;

  return (
    <div className="quiz-container">
      <div className="quiz-header">
        <h2>
          Câu {currentQuiz + 1}/{quizList.length}:
        </h2>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${((currentQuiz + 1) / quizList.length) * 100}%` }}
          ></div>
        </div>
      </div>

      <p className="question">{currentQuestion.question}</p>

      <div className="options-container">
        {currentQuestion.options.map((option, index) => {
          const isSelected = selectedOption === option;
          const isCorrect = option === currentQuestion.answer;
          const showCorrect = selectedOption && isCorrect;
          const showIncorrect = selectedOption && isSelected && !isCorrect;

          return (
            <button
              key={index}
              className={`option 
                ${isSelected ? "selected" : ""} 
                ${showCorrect ? "correct" : ""} 
                ${showIncorrect ? "incorrect" : ""}`}
              onClick={() => handleSelectOption(option, index)}
              disabled={!!selectedOption}
            >
              {option}
            </button>
          );
        })}
      </div>

      <div className="feedback">
        {selectedOption ? (
          <p>
            Câu trả lời của bạn:{" "}
            {selectedOption === currentQuestion.answer ? (
              <span className="correct-answer">Chính xác!</span>
            ) : (
              <span className="incorrect-answer">
                Chưa chính xác!{" "}
                <p className="correct-answer">
                  Đáp án đúng là: {currentQuestion.answer}
                </p>
              </span>
            )}
          </p>
        ) : (
          <p>Chọn đáp án đúng nhất!</p>
        )}
      </div>

      <div className="nav-buttons">
        <button
          className="nav-button prev-button"
          onClick={() => handleChangeQuestion("prev")}
          disabled={currentQuiz === 0}
        >
          Quay lại
        </button>

        {isLastQuestion ? (
          <button
            className="nav-button submit-button"
            onClick={handleSubmitQuiz}
          >
            Nộp bài
          </button>
        ) : (
          <button
            className="nav-button next-button"
            onClick={() => handleChangeQuestion("next")}
          >
            Tiếp theo
          </button>
        )}
      </div>
    </div>
  );
};

export default Quiz;
