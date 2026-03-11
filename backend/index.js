const express = require("express");
const connectDB = require("./src/config/db");
const cors = require("cors");

const app = express();

// ✅ Enable CORS for your frontend (http://localhost:5173)
app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

app.use(express.json());

// ✅ Connect Database
connectDB();

// ✅ Routes
app.use("/api/users", require("./src/routes/userRoutes"));
app.use("/api/quizzes", require("./src/routes/quizRoutes"));
app.use("/api/results", require("./src/routes/resultRoutes")); // 🔥 Added route

// ✅ Start Server
const PORT = 3000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
