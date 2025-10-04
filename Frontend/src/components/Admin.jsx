import React, { useState } from "react";
import axios from "axios";
import "../css/Admin.css";

const Admin = () => {
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState(["", "", "", ""]);
  const [correctAnswer, setCorrectAnswer] = useState(null);
  const [quizList, setQuizList] = useState([]);
  const [loading, setLoading] = useState(false);

  const mathSymbols = [
    { symbol: "√", name: "căn bậc 2" },
    { symbol: "²", name: "mũ 2" },
    { symbol: "³", name: "mũ 3" },
    { symbol: "⁴", name: "mũ 4" },
    { symbol: "π", name: "pi" },
    { symbol: "°", name: "độ" },
    { symbol: "×", name: "nhân" },
    { symbol: "÷", name: "chia" },
    { symbol: "±", name: "cộng trừ" },
    { symbol: "≠", name: "khác" },
    { symbol: "≈", name: "xấp xỉ" },
    { symbol: "≤", name: "nhỏ hơn hoặc bằng" },
    { symbol: "≥", name: "lớn hơn hoặc bằng" },
    { symbol: "∠", name: "góc" },
    { symbol: "∆", name: "tam giác" },
  ];

  const handleOptionChange = (index, value) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const handleCorrectAnswerSelect = (index) => {
    setCorrectAnswer(index);
  };

  const insertMathSymbol = (symbol) => {
    const textarea = document.getElementById("question-input");
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const newQuestion =
      question.substring(0, start) + symbol + question.substring(end);
    setQuestion(newQuestion);

    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + symbol.length, start + symbol.length);
    }, 0);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!question.trim()) {
      alert("Vui lòng nhập câu hỏi!");
      return;
    }

    if (options.some((opt) => !opt.trim())) {
      alert("Vui lòng nhập đầy đủ 4 đáp án!");
      return;
    }

    if (correctAnswer === null) {
      alert("Vui lòng chọn đáp án đúng!");
      return;
    }

    const quizData = {
      question: question.trim(),
      options: options.map((opt) => opt.trim()),
      answer: options[correctAnswer].trim(),
    };

    try {
      setLoading(true);
      const response = await axios.post(
        "http://127.0.0.1:3000/api/create-quiz",
        quizData
      );

      if (response.data.success) {
        alert("Thêm câu hỏi thành công!");
        // Reset form
        setQuestion("");
        setOptions(["", "", "", ""]);
        setCorrectAnswer(null);
        // Load lại danh sách câu hỏi
        fetchQuizList();
      }
    } catch (error) {
      console.error("Lỗi khi thêm câu hỏi:", error);
      alert("Có lỗi xảy ra khi thêm câu hỏi!");
    } finally {
      setLoading(false);
    }
  };

  const fetchQuizList = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:3000/api/get-list-quiz"
      );
      setQuizList(response.data.ListQuiz || []);
    } catch (error) {
      console.error("Lỗi khi lấy danh sách câu hỏi:", error);
    }
  };

  const handleDeleteQuiz = async (quizId) => {
    if (window.confirm("Bạn có chắc muốn xóa câu hỏi này?")) {
      try {
        const response = await axios.delete(
          `http://127.0.0.1:3000/api/delete-quiz/${quizId}`
        );
        if (response.data.success) {
          alert("Xóa câu hỏi thành công!");
          fetchQuizList();
        }
      } catch (error) {
        console.error("Lỗi khi xóa câu hỏi:", error);
        alert("Có lỗi xảy ra khi xóa câu hỏi!");
      }
    }
  };

  // Load danh sách câu hỏi khi component mount
  React.useEffect(() => {
    fetchQuizList();
  }, []);

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1>Trang Quản Trị Câu Hỏi</h1>
        <p>Thêm và quản lý câu hỏi trắc nghiệm</p>
      </div>

      <div className="admin-content">
        <div className="form-section">
          <h2>Thêm Câu Hỏi Mới</h2>

          <form onSubmit={handleSubmit} className="quiz-form">
            <div className="form-group">
              <label htmlFor="question-input">Câu hỏi:</label>
              <textarea
                id="question-input"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Nhập câu hỏi..."
                rows="3"
                className="question-input"
              />
            </div>

            <div className="math-symbols-section">
              <h3>Ký hiệu Toán học:</h3>
              <div className="math-symbols-grid">
                {mathSymbols.map((item, index) => (
                  <button
                    key={index}
                    type="button"
                    className="math-symbol-btn"
                    onClick={() => insertMathSymbol(item.symbol)}
                    title={item.name}
                  >
                    {item.symbol}
                  </button>
                ))}
              </div>
            </div>

            <div className="options-section">
              <h3>Đáp án:</h3>
              {options.map((option, index) => (
                <div key={index} className="option-row">
                  <div className="option-header">
                    <span className="option-label">Đáp án {index + 1}:</span>
                    <button
                      type="button"
                      className={`select-correct-btn ${
                        correctAnswer === index ? "selected" : ""
                      }`}
                      onClick={() => handleCorrectAnswerSelect(index)}
                    >
                      {correctAnswer === index
                        ? "✓ Đáp án đúng"
                        : "Chọn làm đáp án đúng"}
                    </button>
                  </div>
                  <input
                    type="text"
                    value={option}
                    onChange={(e) => handleOptionChange(index, e.target.value)}
                    placeholder={`Nhập đáp án ${index + 1}...`}
                    className="option-input"
                  />
                </div>
              ))}
            </div>

            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? "Đang thêm..." : "Thêm Câu Hỏi"}
            </button>
          </form>
        </div>

        <div className="quiz-list-section">
          <h2>Danh sách Câu Hỏi ({quizList.length})</h2>

          <div className="quiz-list">
            {quizList.length === 0 ? (
              <p className="no-quizzes">Chưa có câu hỏi nào</p>
            ) : (
              quizList.map((quiz, index) => (
                <div key={quiz.quiz_id || index} className="quiz-item">
                  <div className="quiz-header">
                    <h3>
                      Câu {index + 1}: {quiz.question}
                    </h3>
                    <button
                      onClick={() => handleDeleteQuiz(quiz.quiz_id)}
                      className="delete-btn"
                    >
                      Xóa
                    </button>
                  </div>
                  <div className="quiz-options">
                    {quiz.options.map((option, optIndex) => (
                      <div
                        key={optIndex}
                        className={`quiz-option ${
                          option === quiz.answer ? "correct" : ""
                        }`}
                      >
                        <span className="option-letter">
                          {String.fromCharCode(65 + optIndex)}.
                        </span>
                        {option}
                        {option === quiz.answer && (
                          <span className="correct-badge">✓ Đúng</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
