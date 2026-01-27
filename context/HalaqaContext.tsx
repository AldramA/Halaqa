import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import { initDatabase } from "../database/db";
import {
  createHalaqa,
  deleteHalaqa,
  getHalaqas,
  updateHalaqa,
} from "../database/halaqas";
import {
  createSession,
  deleteSession,
  getSessions,
} from "../database/sessions";
import {
  addStudent,
  addStudentToHalaqa,
  deleteStudent,
  getAllStudents,
  getStudentsByHalaqa,
  removeStudentFromHalaqa
} from "../database/students";
import { Halaqa, Session, Student } from "../types";

interface HalaqaContextType {
  halaqas: Halaqa[];
  students: Student[]; // Current halaqa students
  allStudents: Student[]; // Global student list
  sessions: Session[];
  loading: boolean;
  currentHalaqa: Halaqa | null;

  // Halaqa Actions
  setCurrentHalaqaId: (id: number | null) => void;
  refreshHalaqas: () => void;
  addNewHalaqa: (name: string, level: string, description?: string) => void;
  removeHalaqa: (id: number) => void;
  editHalaqa: (
    id: number,
    name: string,
    level: string,
    description?: string,
  ) => void;

  // Student Actions
  refreshStudents: () => void;
  addNewStudent: (
    name: string,
    age: number,
    level: string,
    phone?: string,
    note?: string,
  ) => void; // Adds to global + current halaqa
  addExistingStudentToHalaqa: (studentId: number) => void;
  removeStudentFromCurrentHalaqa: (studentId: number) => void;
  deleteStudentGlobally: (id: number) => void;

  // Session Actions
  refreshSessions: () => void;
  startNewSession: () => number;
  removeSession: (id: number) => void;
}

const HalaqaContext = createContext<HalaqaContextType | undefined>(undefined);

export const HalaqaProvider = ({ children }: { children: ReactNode }) => {
  const [halaqas, setHalaqas] = useState<Halaqa[]>([]);
  const [currentHalaqa, setCurrentHalaqa] = useState<Halaqa | null>(null);

  const [students, setStudents] = useState<Student[]>([]);
  const [allStudents, setAllStudents] = useState<Student[]>([]);
  const [sessions, setSessions] = useState<Session[]>([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      initDatabase();
      refreshHalaqas();
      refreshGlobalStudents();
    } catch (e) {
      console.error("Failed to init DB", e);
    } finally {
      setLoading(false);
    }
  }, []);

  // Effect to load data when current Halaqa changes
  useEffect(() => {
    if (currentHalaqa) {
      refreshStudents();
      refreshSessions();
    } else {
      setStudents([]);
      setSessions([]);
    }
  }, [currentHalaqa]);

  const setCurrentHalaqaId = (id: number | null) => {
    if (id === null) {
      setCurrentHalaqa(null);
      return;
    }
    const selected = halaqas.find((h) => h.id === id);
    setCurrentHalaqa(selected || null);
  };

  const refreshHalaqas = () => {
    setHalaqas(getHalaqas());
  };

  const refreshGlobalStudents = () => {
    setAllStudents(getAllStudents());
  };

  const refreshStudents = () => {
    if (currentHalaqa) {
      setStudents(getStudentsByHalaqa(currentHalaqa.id));
    }
  };

  const refreshSessions = () => {
    if (currentHalaqa) {
      setSessions(getSessions(currentHalaqa.id));
    }
  };

  // --- Halaqa Actions ---
  const addNewHalaqa = (name: string, level: string, description?: string) => {
    createHalaqa(name, level, description);
    refreshHalaqas();
  };

  const removeHalaqa = (id: number) => {
    deleteHalaqa(id);
    if (currentHalaqa?.id === id) {
      setCurrentHalaqa(null);
    }
    refreshHalaqas();
  };

  const editHalaqa = (
    id: number,
    name: string,
    level: string,
    description?: string,
  ) => {
    updateHalaqa(id, name, level, description);
    refreshHalaqas();
    if (currentHalaqa?.id === id) {
      setCurrentHalaqa((prev) =>
        prev ? { ...prev, name, level, description } : null,
      );
    }
  };

  // --- Student Actions ---
  const addNewStudent = (
    name: string,
    age: number,
    level: string,
    phone?: string,
    note?: string,
  ) => {
    const newId = addStudent(name, age, level, phone, note);
    if (currentHalaqa) {
      addStudentToHalaqa(newId, currentHalaqa.id);
      refreshStudents();
    }
    refreshGlobalStudents();
  };

  const addExistingStudentToHalaqa = (studentId: number) => {
    if (currentHalaqa) {
      addStudentToHalaqa(studentId, currentHalaqa.id);
      refreshStudents();
    }
  };

  const removeStudentFromCurrentHalaqa = (studentId: number) => {
    if (currentHalaqa) {
      removeStudentFromHalaqa(studentId, currentHalaqa.id);
      refreshStudents();
    }
  };

  const deleteStudentGlobally = (id: number) => {
    deleteStudent(id);
    refreshStudents();
    refreshGlobalStudents();
  };

  // --- Session Actions ---
  const startNewSession = () => {
    if (!currentHalaqa) throw new Error("No active halaqa");
    const id = createSession(currentHalaqa.id);
    refreshSessions();
    return id;
  };

  const removeSession = (id: number) => {
    deleteSession(id);
    refreshSessions();
  };

  return (
    <HalaqaContext.Provider
      value={{
        halaqas,
        students,
        allStudents,
        sessions,
        loading,
        currentHalaqa,
        setCurrentHalaqaId,
        refreshHalaqas,
        addNewHalaqa,
        removeHalaqa,
        editHalaqa,
        refreshStudents,
        addNewStudent,
        addExistingStudentToHalaqa,
        removeStudentFromCurrentHalaqa,
        deleteStudentGlobally,
        refreshSessions,
        startNewSession,
        removeSession,
      }}
    >
      {children}
    </HalaqaContext.Provider>
  );
};

export const useHalaqa = () => {
  const context = useContext(HalaqaContext);
  if (!context) {
    throw new Error("useHalaqa must be used within a HalaqaProvider");
  }
  return context;
};
