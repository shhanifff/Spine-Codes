import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import router from "./src/Routes/routes.js";

dotenv.config();

const app = express();

/* ---------- MIDDLEWARE ---------- */
app.use(cors());
app.use(express.json());

// /* ---------- ROUTES ---------- */
app.use("/api",router);

/* ---------- ROOT CHECK ---------- */
app.get("/", (req, res) => {
  res.send("🚀 Menu Management API is running");
});

/* ---------- RUN SERVER ---------- */
const PORT = process.env.PORT;

mongoose
  .connect(process.env.MONGODB_URL)
  .then(() => {
    console.log("MongoDB Connected");
    app.listen(PORT, () => {
      console.log(`Server running on PORT :${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });
