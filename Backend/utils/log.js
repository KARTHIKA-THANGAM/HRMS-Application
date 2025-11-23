import { getDB, saveDB } from "../db.js";
import fs from "fs";

export function writeLog(message) {
  const db = getDB();
  const id = Date.now().toString();

  db.run(
    `INSERT INTO logs (id, timestamp, message)
     VALUES (?, datetime('now'), ?)`,
    [id, message]
  );

  saveDB();

  fs.appendFileSync("./actions.log", `[${new Date().toISOString()}] ${message}\n`);
}
