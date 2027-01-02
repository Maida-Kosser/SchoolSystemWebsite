import { createContext, useContext, useState } from "react";
import { loadStudents, saveStudents } from "../api/studentStorage";

const StudentContext = createContext(null);
export function StudentProvider({ children }) {
  const [initial] = useState(() => {
    try {
      return { students: loadStudents(), error: "" };
    } catch {
      return {
        students: [],
        error:
          "Could not read saved demo data. Check your browser storage settings.",
      };
    }
  });
  const [students, setStudents] = useState(initial.students);
  const [error, setError] = useState(initial.error);

  function updateStudents(nextStudents) {
    try {
      saveStudents(nextStudents);
      setStudents(nextStudents);
      setError("");
      return true;
    } catch {
      setError(
        "Could not save changes. Check your browser storage settings and try again.",
      );
      return false;
    }
  }
  function addStudent(student) {
    const id =
      globalThis.crypto?.randomUUID?.() ??
      `student-${Date.now()}-${Math.random().toString(36).slice(2)}`;
    return updateStudents([{ ...student, id }, ...students]);
  }
  function editStudent(id, student) {
    return updateStudents(
      students.map((entry) => (entry.id === id ? { ...student, id } : entry)),
    );
  }
  function deleteStudent(id) {
    return updateStudents(students.filter((entry) => entry.id !== id));
  }
  return (
    <StudentContext.Provider
      value={{ students, error, addStudent, editStudent, deleteStudent }}
    >
      {children}
    </StudentContext.Provider>
  );
}
export function useStudents() {
  const context = useContext(StudentContext);
  if (!context)
    throw new Error("useStudents must be used within StudentProvider");
  return context;
}
