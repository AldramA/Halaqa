import * as SQLite from "expo-sqlite";

export const db = SQLite.openDatabaseSync("halaqa_v2.db"); // Using a new DB file for V2 to avoid migration conflicts during dev

export const initDatabase = () => {
  db.execSync(`
    PRAGMA foreign_keys = ON;
    
    CREATE TABLE IF NOT EXISTS students (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      age INTEGER NOT NULL,
      phone TEXT,
      level TEXT NOT NULL,
      created_at TEXT NOT NULL,
      note TEXT
    );

    CREATE TABLE IF NOT EXISTS halaqas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT,
      level TEXT,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS student_halaqas (
      student_id INTEGER NOT NULL,
      halaqa_id INTEGER NOT NULL,
      joined_at TEXT NOT NULL,
      PRIMARY KEY (student_id, halaqa_id),
      FOREIGN KEY (student_id) REFERENCES students (id) ON DELETE CASCADE,
      FOREIGN KEY (halaqa_id) REFERENCES halaqas (id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS sessions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      halaqa_id INTEGER NOT NULL,
      date TEXT NOT NULL,
      FOREIGN KEY (halaqa_id) REFERENCES halaqas (id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS attendance (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      session_id INTEGER NOT NULL,
      student_id INTEGER NOT NULL,
      status TEXT CHECK(status IN ('PRESENT', 'ABSENT')) NOT NULL,
      note TEXT,
      FOREIGN KEY (session_id) REFERENCES sessions (id) ON DELETE CASCADE,
      FOREIGN KEY (student_id) REFERENCES students (id) ON DELETE CASCADE
    );
  `);
};
