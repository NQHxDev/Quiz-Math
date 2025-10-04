import express from "express";
import dotenv from "dotenv";

import serverRouter from "./src/routers/mainRouter.js";

dotenv.config();

const port = process.env.PORT || 3000;
const hostname = process.env.HOST_NAME || "127.0.0.1";

const app = express();

app.use("/api", serverRouter);

app.listen(port, hostname, () => {
  console.log(`Server running at: http://${hostname}:${port}`);
});
