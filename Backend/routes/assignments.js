import express from "express";
import { auth } from "../utils/auth.js";
import { assignEmployee, getAssignments } from "../models/employeeTeam.js";
import { writeLog } from "../utils/log.js";

const router = express.Router();

router.post("/", auth, (req, res) => {
  const { employee_id, team_id } = req.body;
  assignEmployee(employee_id, team_id);
  writeLog(`User '${req.user.id}' assigned employee '${employee_id}' to team '${team_id}'`);
  res.json({ message: "Assigned" });
});

router.get("/", auth, (req, res) => {
  res.json(getAssignments(req.user.org_id));
});

export default router;
