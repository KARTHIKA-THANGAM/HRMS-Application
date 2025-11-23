import initSqlJs from "sql.js";
import fs from "fs";

let SQL = null;
let db = null;

export async function initDB() {
  SQL = await initSqlJs({
    locateFile: file => `node_modules/sql.js/dist/${file}`
  });

  const dbPath = "./database.sqlite";

  if (fs.existsSync(dbPath)) {
    const file = fs.readFileSync(dbPath);
    db = new SQL.Database(file);
  } else {
    db = new SQL.Database();
    createTables();
    saveDB();
  }
}

export function saveDB() {
  const data = db.export();
  const buffer = Buffer.from(data);
  fs.writeFileSync("./database.sqlite", buffer);
}

function createTables() {
  db.run(`
    CREATE TABLE users(
      id TEXT PRIMARY KEY,
      org_id TEXT,
      email TEXT UNIQUE,
      password TEXT
    );

    CREATE TABLE organisations(
      id TEXT PRIMARY KEY,
      name TEXT
    );

    CREATE TABLE employees(
      id TEXT PRIMARY KEY,
      org_id TEXT,
      name TEXT,
      role TEXT
    );

    CREATE TABLE teams(
      id TEXT PRIMARY KEY,
      org_id TEXT,
      name TEXT
    );

    CREATE TABLE employee_team(
      id TEXT PRIMARY KEY,
      employee_id TEXT,
      team_id TEXT
    );

    CREATE TABLE logs(
      id TEXT PRIMARY KEY,
      timestamp TEXT,
      message TEXT
    );
  `);
}

export function getDB() {
  return db;
}
