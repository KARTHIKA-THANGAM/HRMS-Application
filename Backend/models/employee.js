import { getDB, saveDB } from "../db.js";
import { v4 as uuid } from "uuid";

export function createEmployee(org_id, name, role) {
  const db = getDB();
  const id = uuid();

  db.run(
    `INSERT INTO employees(id, org_id, name, role)
     VALUES (?, ?, ?, ?)`,
    [id, org_id, name, role]
  );

  saveDB();
  return { id, name, role };
}

export function getEmployees(org_id) {
  const db = getDB();
  const result = db.exec(`SELECT * FROM employees WHERE org_id='${org_id}'`);
  return result.length ? result[0].values : [];
}

export function updateEmployee(id, name, role) {
  const db = getDB();
  db.run(`UPDATE employees SET name=?, role=? WHERE id=?`, [
    name,
    role,
    id
  ]);
  saveDB();
}

export function deleteEmployee(id) {
  const db = getDB();
  db.run(`DELETE FROM employees WHERE id=?`, [id]);
  saveDB();
}
