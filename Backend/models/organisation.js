import { getDB, saveDB } from "../db.js";
import { v4 as uuid } from "uuid";

export function createOrg(name) {
  const db = getDB();
  const id = uuid();

  db.run(`INSERT INTO organisations(id, name) VALUES (?, ?)`, [id, name]);
  saveDB();

  return { id, name };
}
