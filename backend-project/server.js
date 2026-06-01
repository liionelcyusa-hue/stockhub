import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";

import productRoutes from "./routes/products.js";
import warehouseRoutes from "./routes/warehouses.js";
import transactionRoutes from "./routes/transactions.js";
import reportRoutes from "./routes/reports.js";
import authRoutes from "./routes/auth.js";
import User from "./models/User.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/warehouses", warehouseRoutes);
app.use("/api/transactions", transactionRoutes);
app.use("/api/reports", reportRoutes);

async function seedAdmin() {
  const existing = await User.findOne({ username: "admin" });
  if (!existing) {
    await User.create({ username: "admin", password: "password123" });
    console.log('Default user created: admin / password123');
  }
}

mongoose
  .connect(process.env.MONGODB_URI || "mongodb://localhost:27017/stock_management")
  .then(async () => {
    console.log("Connected to MongoDB");
    await seedAdmin();
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
    process.exit(1);
  });
