import express from "express";
import { auth } from "../utils/auth.js";
import { createTeam, getTeams } from "../models/team.js";
import { writeLog } from "../utils/log.js";

const router = express.Router();

router.post("/", auth, (req, res) => {
  const team = createTeam(req.user.org_id, req.body.name);
  writeLog(`User '${req.user.id}' created team '${team.id}'`);
  res.json(team);
});

router.get("/", auth, (req, res) => {
  res.json(getTeams(req.user.org_id));
});

export default router;
