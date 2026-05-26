require("dotenv").config();

const cors = require("cors");
const express = require("express");
const teacherRoutes = require("./routes/teacher.routes");
const teacherPositionRoutes = require("./routes/teacherPosition.routes");
const errorMiddleware = require("./middlewares/error.middleware");

const app = express();

app.use(
  cors({
    origin: (origin, callback) => {
      const allowedOrigins = [
        process.env.CLIENT_URL,
        "http://localhost:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5173",
        "http://127.0.0.1:5174",
      ].filter(Boolean);

      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(null, false);
    },
  })
);
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Teacher Management API" });
});

app.use("/teachers", teacherRoutes);
app.use("/teacher-positions", teacherPositionRoutes);

app.use(errorMiddleware);

module.exports = app;
