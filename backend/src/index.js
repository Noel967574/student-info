import express from "express";
import dotenv from "dotenv";
import morgan from "morgan";
import cors from "cors";

import { dbConnection } from "./config/dbConnection.js";
import userRoutes from "./routes/users.js";
import eventRoutes from "./routes/eventRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Logger
if (process.env.ENV === "development") app.use(morgan("dev"));

// Middleware
app.use(express.json());
app.use(cors());

// Routes
app.get("/", (req, res) => res.send("Welcome to the Student Information Board API"));
app.use("/api/user", userRoutes);
app.use("/api/events", eventRoutes);

// DB + Server
dbConnection()
  .then(() => {
    console.log("Database connected");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch(err => console.log("DB connection error:", err));



  
  