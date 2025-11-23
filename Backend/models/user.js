import { getDB, saveDB } from "../db.js";
import bcrypt from "bcryptjs";
import { v4 as uuid } from "uuid";

export function createUser(org_id, email, password) {
  const db = getDB();
  const id = uuid();
  const hashed = bcrypt.hashSync(password, 8);

  db.run(
    `INSERT INTO users(id, org_id, email, password)
     VALUES (?, ?, ?, ?)`,
    [id, org_id, email, hashed]
  );

  saveDB();
  return { id, email };
}

export function findUser(email) {
  const db = getDB();
  const result = db.exec(`SELECT * FROM users WHERE email='${email}'`);
  if (!result.length) return null;

  const row = result[0].values[0];
  return {
    id: row[0],
    org_id: row[1],
    email: row[2],
    password: row[3]
  };
}
