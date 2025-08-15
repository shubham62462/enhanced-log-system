import express from "express";
import cors from "cors";
import { logRoutes } from "./routes/logRoutes";

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

app.use("/logs", logRoutes);

app.get("/health", (_, res) =>
  res.json({ status: "healthy", timestamp: new Date().toISOString() })
);

export default app;
