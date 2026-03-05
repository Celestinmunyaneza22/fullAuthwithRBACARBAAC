import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/authRoutes.js";

dotenv.config();

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static("public"));   // 🔥 static CSS

app.set("view engine", "ejs");

app.use("/", authRoutes);

app.listen(process.env.PORT, () => {
  console.log("Server running on port 9000");
});