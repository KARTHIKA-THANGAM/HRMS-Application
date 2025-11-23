import { getDB, saveDB } from "../db.js";
import { v4 as uuid } from "uuid";

export function createTeam(org_id, name) {
  const db = getDB();
  const id = uuid();

  db.run(
    `INSERT INTO teams(id, org_id, name)
     VALUES (?, ?, ?)`,
    [id, org_id, name]
  );

  saveDB();
  return { id, name };
}

export function getTeams(org_id) {
  const db = getDB();
  const result = db.exec(`SELECT * FROM teams WHERE org_id='${org_id}'`);
  return result.length ? result[0].values : [];
}
