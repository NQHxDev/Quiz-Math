import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Quiz from "./components/Quiz";
import StartQuiz from "./components/StartQuiz";
import Admin from "./components/Admin"; // 👈 thêm trang admin

function App() {
  const [countQuiz, setCountQuiz] = useState(0);
  const [start, setStart] = useState(false);

  return (
    <BrowserRouter>
      <Routes>
        {/* Trang chính / */}
        <Route
          path="/"
          element={
            <div className="container">
              <h1>NQHxDev Quiz Math</h1>
              <hr />
              {!start ? (
                <StartQuiz
                  onStart={(count) => {
                    setCountQuiz(count);
                    setStart(true);
                  }}
                />
              ) : (
                <Quiz countQuiz={countQuiz} />
              )}
            </div>
          }
        />

        {/* Trang admin - KHÔNG bọc trong container cũ */}
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
