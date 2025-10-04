import React, { useState } from "react";

const StartQuiz = ({ onStart }) => {
  const [count, setCount] = useState(0);

  return (
    <>
      <h2>Chọn số câu hỏi muốn làm</h2>
      <input
        id="count-quiz"
        name="count-quiz"
        type="number"
        className="input-container"
        min="0"
        value={count}
        onChange={(e) => setCount(Number(e.target.value))}
      />
      <button
        className="agree-button"
        onClick={() => {
          if (count > 0) onStart(count);
        }}
      >
        Xác nhận
      </button>
    </>
  );
};

export default StartQuiz;
