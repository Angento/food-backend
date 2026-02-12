require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const path = require("path");

const app = express();

app.use(express.json());
app.use(express.static("public")); // cho frontend

// ===== CONNECT DATABASE =====
async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB Connected!");
  } catch (err) {
    console.error("❌ Mongo Error:", err.message);
    process.exit(1);
  }
}

connectDB();

// ===== ROUTES =====
const foodRoutes = require("./routes/FoodRoutes");
app.use("/api/foods", foodRoutes);

// ===== TEST ROUTE =====
app.get("/", (req, res) => {
  res.send("Server đang chạy 🚀");
});

// ===== START SERVER =====
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server chạy ở port ${PORT}`);
});
