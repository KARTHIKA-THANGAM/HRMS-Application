import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { initDB } from "./db.js";

import authRoutes from "./routes/auth.js";
import employeeRoutes from "./routes/employees.js";
import teamRoutes from "./routes/teams.js";
import assignmentRoutes from "./routes/assignments.js";

dotenv.config();
await initDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/employees", employeeRoutes);
app.use("/teams", teamRoutes);
app.use("/assignments", assignmentRoutes);

app.listen(5000, () => console.log("Backend running on port 5000"));
