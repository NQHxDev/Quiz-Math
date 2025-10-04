import connection from "../configs/configDatabase.js";

export const getListQuiz = async (req, res) => {
  try {
    const [row] = await connection.query(`
            Select * from quiz    
        `);
    res.status(200).send({ ListQuiz: row });
  } catch (error) {
    res.status(200).send("Lỗi kết nối Database");
  }
};
