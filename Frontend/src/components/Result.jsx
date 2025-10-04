import React from "react";

const Result = ({ userAnswers, quizList, handleRestartQuiz }) => {
  const calculateScore = () => {
    let correctCount = 0;
    userAnswers.forEach((answerIndex, index) => {
      if (answerIndex !== null && answerIndex !== undefined) {
        const selectedOption = quizList[index].options[answerIndex];
        if (selectedOption === quizList[index].answer) {
          correctCount++;
        }
      }
    });
    return correctCount;
  };

  const score = calculateScore();
  const totalQuestions = quizList.length;

  return (
    <div className="">
      <h2>Kết quả bài quiz</h2>
      <div className="score">
        Bạn đã trả lời đúng {score}/{totalQuestions} câu hỏi (
        {Math.round((score / totalQuestions) * 100)}%)
      </div>

      <div className="quiz-review">
        {quizList.map((quiz, index) => {
          const userAnswerIndex = userAnswers[index];
          const userAnswer =
            userAnswerIndex !== null
              ? quiz.options[userAnswerIndex]
              : "Chưa trả lời";
          const isCorrect = userAnswer === quiz.answer;

          return (
            <div
              key={index}
              className={`review-item ${isCorrect ? "correct" : "incorrect"}`}
            >
              <h3>
                Câu {index + 1}: {quiz.question}
              </h3>
              <p>
                Đáp án của bạn: <span>{userAnswer}</span>
              </p>
              <p>
                Đáp án đúng:{" "}
                <span className="correct-answer">{quiz.answer}</span>
              </p>
            </div>
          );
        })}
      </div>

      <button className="restart-button" onClick={handleRestartQuiz}>
        Làm lại bài quiz
      </button>
    </div>
  );
};

export default Result;
