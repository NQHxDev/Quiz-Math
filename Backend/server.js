import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

import serverRouter from "./src/routers/mainRouter.js";

dotenv.config();

const port = process.env.PORT || 3000;
const hostname = process.env.HOST_NAME || "127.0.0.1";

const app = express();

// Lấy đường dẫn tuyệt đối (vì dùng ESModule)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middlewares
app.use(express.json());
app.use("/api", serverRouter);

if (process.env.NODE_ENV !== "production") {
  app.use(
    cors({
      origin: "http://localhost:5173",
      methods: ["GET", "POST", "PUT", "DELETE"],
      credentials: true,
    })
  );
}

const frontendPath = path.join(__dirname, "public");
app.use(express.static(frontendPath));

app.get("*", (req, res) => {
  res.sendFile(path.join(frontendPath, "index.html"));
});

app.listen(port, hostname, () => {
  console.log(`Server Running at: http://${hostname}:${port}`);
});
