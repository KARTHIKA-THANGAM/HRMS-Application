import { getDB, saveDB } from "../db.js";
import { v4 as uuid } from "uuid";

export function assignEmployee(employee_id, team_id) {
  const db = getDB();
  const id = uuid();

  db.run(
    `INSERT INTO employee_team(id, employee_id, team_id)
     VALUES (?, ?, ?)`,
    [id, employee_id, team_id]
  );

  saveDB();
}

export function getAssignments(org_id) {
  const db = getDB();
  const result = db.exec(`
    SELECT e.name, t.name
    FROM employee_team et
    JOIN employees e ON et.employee_id = e.id
    JOIN teams t ON et.team_id = t.id
    WHERE e.org_id='${org_id}'
  `);

  return result.length ? result[0].values : [];
}
