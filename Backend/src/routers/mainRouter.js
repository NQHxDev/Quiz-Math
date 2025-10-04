import express from "express";

const router = express.Router();

import {
  getListQuiz,
  updateListQuiz,
  deleteQuiz,
} from "../controllers/mainController.js";

router.get("/get-list-quiz", getListQuiz);

router.post("/create-quiz", updateListQuiz);

router.delete("/delete-quiz/:id", deleteQuiz);

export default router;
