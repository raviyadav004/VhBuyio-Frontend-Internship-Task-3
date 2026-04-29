import { useState, useEffect } from "react";

const STORAGE_KEY = "vhbuyio_students";
const COURSES = ["B.TECH (CSE)", "BCA", "MBA", "BBA", "B.PHARMA"];
const GRADES = ["A", "B", "C"];
const STATUS = ["Active", "Inactive"];

function generateStudents(count = 1000) {
  return Array.from({ length: count }, (_, i) => ({
    id: Date.now() + i,
    name: `Student ${i + 1}`,
    email: `student${i + 1}@mail.com`,
    age: 18 + (i % 5),
    course: COURSES[i % COURSES.length],
    grade: GRADES[i % GRADES.length],
    status: STATUS[i % 2],
  }));
}

export default function useStudents() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);

      if (stored) {
        const parsed = JSON.parse(stored);

        if (Array.isArray(parsed) && parsed.length > 0) {
          setStudents(parsed);
        } else {
          const data = generateStudents();
          setStudents(data);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        }
      } else {
        const data = generateStudents();
        setStudents(data);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      }
    } catch {
      const data = generateStudents();
      setStudents(data);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }
  }, []);

  useEffect(() => {
    if (students.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
    }
  }, [students]);

  const addStudent = (data) => {
    setStudents((prev) => [
      {
        ...data,
        id: Date.now(),
      },
      ...prev,
    ]);
  };

  const updateStudent = (id, updated) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, ...updated } : s))
    );
  };

  const deleteStudent = (id) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
  };

  return { students, addStudent, updateStudent, deleteStudent };
}