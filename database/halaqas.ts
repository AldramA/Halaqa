import { Halaqa, HalaqaStats } from "../types";
import { db } from "./db";

export const createHalaqa = (
  name: string,
  level: string,
  description?: string,
) => {
  const createdAt = new Date().toISOString();
  const result = db.runSync(
    "INSERT INTO halaqas (name, level, description, created_at) VALUES (?, ?, ?, ?)",
    name,
    level,
    description ?? null,
    createdAt,
  );
  return result.lastInsertRowId;
};

export const getHalaqas = (): Halaqa[] => {
  return db.getAllSync<Halaqa>(
    "SELECT * FROM halaqas ORDER BY created_at DESC",
  );
};

export const getHalaqa = (id: number): Halaqa | null => {
  return db.getFirstSync<Halaqa>("SELECT * FROM halaqas WHERE id = ?", id);
};

export const updateHalaqa = (
  id: number,
  name: string,
  level: string,
  description?: string,
) => {
  db.runSync(
    "UPDATE halaqas SET name = ?, level = ?, description = ? WHERE id = ?",
    name,
    level,
    description ?? null,
    id,
  );
};

export const deleteHalaqa = (id: number) => {
  db.runSync("DELETE FROM halaqas WHERE id = ?", id);
};

export const getHalaqaStats = (halaqaId: number): HalaqaStats => {
  const studentCount = db.getFirstSync<{ count: number }>(
    "SELECT COUNT(*) as count FROM student_halaqas WHERE halaqa_id = ?",
    halaqaId,
  );

  const sessionCount = db.getFirstSync<{ count: number }>(
    "SELECT COUNT(*) as count FROM sessions WHERE halaqa_id = ?",
    halaqaId,
  );

  return {
    studentCount: studentCount?.count ?? 0,
    sessionCount: sessionCount?.count ?? 0,
  };
};
