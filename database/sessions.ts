import { Attendance, Session } from "../types";
import { db } from "./db";

export const createSession = (halaqaId: number) => {
  const date = new Date().toISOString();
  const result = db.runSync(
    "INSERT INTO sessions (halaqa_id, date) VALUES (?, ?)",
    halaqaId,
    date,
  );
  return result.lastInsertRowId;
};

export const getSessions = (halaqaId: number): Session[] => {
  return db.getAllSync<Session>(
    "SELECT * FROM sessions WHERE halaqa_id = ? ORDER BY date DESC",
    halaqaId,
  );
};

export const deleteSession = (sessionId: number) => {
  db.runSync("DELETE FROM sessions WHERE id = ?", sessionId);
};

export const markAttendance = (
  sessionId: number,
  studentId: number,
  status: "PRESENT" | "ABSENT",
  note?: string,
) => {
  const existing = db.getFirstSync<{ id: number }>(
    "SELECT id FROM attendance WHERE session_id = ? AND student_id = ?",
    sessionId,
    studentId,
  );

  if (existing) {
    db.runSync(
      "UPDATE attendance SET status = ?, note = ? WHERE id = ?",
      status,
      note ?? null,
      existing.id,
    );
  } else {
    db.runSync(
      "INSERT INTO attendance (session_id, student_id, status, note) VALUES (?, ?, ?, ?)",
      sessionId,
      studentId,
      status,
      note ?? null,
    );
  }
};

export const getSessionAttendance = (sessionId: number): Attendance[] => {
  return db.getAllSync<Attendance>(
    "SELECT * FROM attendance WHERE session_id = ?",
    sessionId,
  );
};

export const getSessionDetails = (sessionId: number) => {
  return db.getFirstSync<Session>(
    "SELECT * FROM sessions WHERE id = ?",
    sessionId,
  );
};
