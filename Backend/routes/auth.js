import express from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { findUser, createUser } from "../models/user.js";
import { createOrg } from "../models/organisation.js";
import { writeLog } from "../utils/log.js";

const router = express.Router();

router.post("/register", (req, res) => {
  const { orgName, email, password } = req.body;

  const org = createOrg(orgName);
  const user = createUser(org.id, email, password);

  writeLog(`User '${user.id}' registered for org '${org.id}'`);

  res.json({ message: "Registered", org, user });
});

router.post("/login", (req, res) => {
  const { email, password } = req.body;
  const user = findUser(email);

  if (!user) return res.status(404).json({ error: "User not found" });

  if (!bcrypt.compareSync(password, user.password))
    return res.status(400).json({ error: "Wrong password" });

  const token = jwt.sign(
    { id: user.id, org_id: user.org_id },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  writeLog(`User '${user.id}' logged in`);

  res.json({ token });
});

export default router;
