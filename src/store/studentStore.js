import { create } from "zustand";
import { persist } from "zustand/middleware";

const STORAGE_KEY = "vhbuyio_students";
const COURSES = ["B.TECH (CSE)", "BCA", "MBA", "BBA", "B.PHARMA"];
const GRADES = ["A", "B", "C"];
const STATUS = ["Active", "Inactive"];

const generateStudents = (count = 1000) =>
  Array.from({ length: count }, (_, i) => ({
    id: Date.now() + i,
    name: `Student ${i + 1}`,
    email: `student${i + 1}@mail.com`,
    age: 18 + (i % 5),
    course: COURSES[i % COURSES.length],
    grade: GRADES[i % GRADES.length],
    status: STATUS[i % 2],
  }));

export const useStudentStore = create(
  persist(
    (set, get) => ({
      students: [],
      hasHydrated: false,
      setHydrated: () => set({ hasHydrated: true }),
      initialize: () => {
        const { students, hasHydrated } = get();

        if (hasHydrated && students.length === 0) {
          set({ students: generateStudents() });
        }
      },

      addStudent: (data) =>
        set((state) => ({
          students: [
            { ...data, id: Date.now() },
            ...state.students,
          ],
        })),

      updateStudent: (id, updatedData) =>
        set((state) => ({
          students: state.students.map((s) =>
            s.id === id ? { ...s, ...updatedData } : s
          ),
        })),

      deleteStudent: (id) =>
        set((state) => ({
          students: state.students.filter((s) => s.id !== id),
        })),
    }),
    {
      name: STORAGE_KEY,
      onRehydrateStorage: () => (state) => {
        state?.setHydrated();
      },
    }
  )
);