import connection from "../configs/configDatabase.js";

export const getListQuiz = async (req, res) => {
  try {
    const [rows] = await connection.query("SELECT * FROM quiz");

    const parsedRows = rows.map((quiz) => ({
      ...quiz,
      options: JSON.parse(quiz.options),
    }));

    res.status(200).json({ ListQuiz: parsedRows });
  } catch (error) {
    console.error("Lỗi khi lấy dữ liệu quiz:", error);
    res.status(500).send("Lỗi kết nối Database");
  }
};

export const updateListQuiz = async (req, res) => {
  try {
    const { question, options, answer } = req.body;

    const optionsString = JSON.stringify(options);

    await connection.query(
      "INSERT INTO quiz (question, options, answer) VALUES (?, ?, ?)",
      [question, optionsString, answer]
    );

    res
      .status(200)
      .json({ success: true, message: "Create new Question Successfully" });
  } catch (error) {
    console.error("Lỗi khi thêm câu hỏi:", error);
    res.status(500).send("Lỗi kết nối Database");
  }
};

export const deleteQuiz = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ success: false, message: "Thiếu Quiz ID" });
    }

    const [result] = await connection.query(
      "DELETE FROM quiz WHERE quiz_id = ?",
      [id]
    );

    if (result.affectedRows === 0) {
      return res
        .status(404)
        .json({ success: false, message: "Không tìm thấy câu hỏi để xóa" });
    }

    res.status(200).json({ success: true, message: "Xóa câu hỏi thành công!" });
  } catch (error) {
    console.error("Lỗi khi xóa câu hỏi:", error);
    res.status(500).json({ success: false, message: "Lỗi kết nối Database" });
  }
};
