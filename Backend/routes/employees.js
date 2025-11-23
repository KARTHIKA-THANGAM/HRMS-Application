import express from "express";
import { auth } from "../utils/auth.js";
import {
  createEmployee,
  getEmployees,
  updateEmployee,
  deleteEmployee
} from "../models/employee.js";
import { writeLog } from "../utils/log.js";

const router = express.Router();

router.post("/", auth, (req, res) => {
  const emp = createEmployee(
    req.user.org_id,
    req.body.name,
    req.body.role
  );
  writeLog(`User '${req.user.id}' added employee '${emp.id}'`);
  res.json(emp);
});

router.get("/", auth, (req, res) => {
  res.json(getEmployees(req.user.org_id));
});

router.put("/:id", auth, (req, res) => {
  updateEmployee(req.params.id, req.body.name, req.body.role);
  writeLog(`User '${req.user.id}' updated employee '${req.params.id}'`);
  res.json({ message: "Updated" });
});

router.delete("/:id", auth, (req, res) => {
  deleteEmployee(req.params.id);
  writeLog(`User '${req.user.id}' deleted employee '${req.params.id}'`);
  res.json({ message: "Deleted" });
});

export default router;
