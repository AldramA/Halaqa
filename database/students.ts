import { Student, StudentStats } from "../types";
import { db } from "./db";

// Global Student Operations
export const addStudent = (
  name: string,
  age: number,
  level: string,
  phone?: string,
  note?: string,
) => {
  const createdAt = new Date().toISOString();
  const result = db.runSync(
    "INSERT INTO students (name, age, level, phone, created_at, note) VALUES (?, ?, ?, ?, ?, ?)",
    name,
    age,
    level,
    phone ?? null,
    createdAt,
    note ?? null,
  );
  return result.lastInsertRowId;
};

export const getAllStudents = (): Student[] => {
  return db.getAllSync<Student>("SELECT * FROM students ORDER BY name ASC");
};

// Halaqa-Specific Operations
export const getStudentsByHalaqa = (halaqaId: number): Student[] => {
  return db.getAllSync<Student>(
    `SELECT s.* FROM students s
     JOIN student_halaqas sh ON s.id = sh.student_id
     WHERE sh.halaqa_id = ?
     ORDER BY s.name ASC`,
    halaqaId,
  );
};

export const addStudentToHalaqa = (studentId: number, halaqaId: number) => {
  const joinedAt = new Date().toISOString();
  db.runSync(
    "INSERT OR IGNORE INTO student_halaqas (student_id, halaqa_id, joined_at) VALUES (?, ?, ?)",
    studentId,
    halaqaId,
    joinedAt,
  );
};

export const removeStudentFromHalaqa = (
  studentId: number,
  halaqaId: number,
) => {
  db.runSync(
    "DELETE FROM student_halaqas WHERE student_id = ? AND halaqa_id = ?",
    studentId,
    halaqaId,
  );
};

export const getStudent = (id: number): Student | null => {
  return db.getFirstSync<Student>("SELECT * FROM students WHERE id = ?", id);
};

export const updateStudent = (
  id: number,
  name: string,
  age: number,
  level: string,
  phone?: string,
  note?: string,
) => {
  db.runSync(
    "UPDATE students SET name = ?, age = ?, level = ?, phone = ?, note = ? WHERE id = ?",
    name,
    age,
    level,
    phone ?? null,
    note ?? null,
    id,
  );
};

export const deleteStudent = (id: number) => {
  db.runSync("DELETE FROM students WHERE id = ?", id);
};

export const getStudentStats = (
  studentId: number,
  halaqaId?: number,
): StudentStats => {
  let presentQuery =
    "SELECT COUNT(*) as count FROM attendance a JOIN sessions s ON a.session_id = s.id WHERE a.student_id = ? AND a.status = 'PRESENT'";
  let absentQuery =
    "SELECT COUNT(*) as count FROM attendance a JOIN sessions s ON a.session_id = s.id WHERE a.student_id = ? AND a.status = 'ABSENT'";
  let lastAttendedQuery =
    "SELECT s.date FROM sessions s JOIN attendance a ON s.id = a.session_id WHERE a.student_id = ? AND a.status = 'PRESENT'";

  const params: any[] = [studentId];

  if (halaqaId) {
    presentQuery += " AND s.halaqa_id = ?";
    absentQuery += " AND s.halaqa_id = ?";
    lastAttendedQuery += " AND s.halaqa_id = ?";
    params.push(halaqaId);
  }

  lastAttendedQuery += " ORDER BY s.date DESC LIMIT 1";

  const present = db.getFirstSync<{ count: number }>(presentQuery, ...params);
  const absent = db.getFirstSync<{ count: number }>(absentQuery, ...params);
  const lastAttended = db.getFirstSync<{ date: string }>(
    lastAttendedQuery,
    ...params,
  );

  const totalPresent = present?.count ?? 0;
  const totalAbsent = absent?.count ?? 0;
  const total = totalPresent + totalAbsent;

  return {
    totalPresent,
    totalAbsent,
    lastAttended: lastAttended?.date,
    commitmentRate: total > 0 ? Math.round((totalPresent / total) * 100) : 0,
  };
};
