import { connect } from "./src/config/Database";
import morgan from "morgan";
import cors from "cors";
import authMiddleware from "./src/middleware/auth.middleware";
const express = require("express");
const app = express();
const authRoutes = require("./src/routes/auth.routes");
const projectRoutes = require("./src/routes/projects.routes");
const PORT = process.env.PORT || 3000;
connect();

app.use(morgan("dev"));
app.use(cors({
  origin: true,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  exposedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("Welcome to the PMT API");
});
app.get("/health", (req, res) => {
    res.send("Server is running and Health is 100%");
  });

app.use("/api/auth", authRoutes);
app.use("/api/project",authMiddleware,  projectRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});