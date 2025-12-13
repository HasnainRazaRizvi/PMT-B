import { connect } from "./src/config/Database";
import morgan from "morgan";
import cors from "cors";
const express = require("express");
const app = express();
const authRoutes = require("./src/routes/auth.routes");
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
  res.send("Hello World");
});
app.get("/health", (req, res) => {
    res.send("Server is running and Health is 98%");
  });

app.use("/api/auth", authRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});