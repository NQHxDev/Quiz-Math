import express from "express";

const router = express.Router();

import { getListQuiz } from "../controllers/mainController.js";

router.get("/getListQuiz", getListQuiz);

export default router;
