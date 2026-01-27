export interface Student {
  id: number;
  name: string;
  age: number;
  phone?: string;
  level: string; // Global level or initial level
  created_at: string;
  note?: string;
}

export interface Halaqa {
  id: number;
  name: string;
  description?: string;
  level: string;
  created_at: string;
}

export interface StudentHalaqa {
  student_id: number;
  halaqa_id: number;
  joined_at: string;
}

export interface Session {
  id: number;
  halaqa_id: number;
  date: string;
}

export interface Attendance {
  id: number;
  session_id: number;
  student_id: number;
  status: "PRESENT" | "ABSENT";
  note?: string;
}

export interface StudentStats {
  totalPresent: number;
  totalAbsent: number;
  lastAttended?: string;
  commitmentRate: number;
}

export interface HalaqaStats {
  studentCount: number;
  sessionCount: number;
}
