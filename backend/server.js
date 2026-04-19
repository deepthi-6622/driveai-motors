import express from "express";
import cors from "cors";
import { processQuery } from "./ai.js";

const app = express();

app.use(cors());
app.use(express.json());

app.post("/ai", (req, res) => {
  const { message } = req.body;
  const result = processQuery(message);
  res.json(result);
});

app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});