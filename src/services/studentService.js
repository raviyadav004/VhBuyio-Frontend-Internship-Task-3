const STORAGE_KEY = "students_db";

const COURSES = ["CSE", "IT", "ECE", "ME", "CE"];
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

function initDB() {
  const existing = localStorage.getItem(STORAGE_KEY);
  if (!existing) {
    localStorage.setItem( STORAGE_KEY, JSON.stringify(generateStudents())
    );
  }
}

export const getStudentsApi = async () => {
  initDB();
  return JSON.parse(localStorage.getItem(STORAGE_KEY));
};

export const addStudentApi = async (student) => {
  const data = await getStudentsApi();
  const newStudent = { ...student, id: Date.now() };
  const updated = [newStudent, ...data];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return newStudent;
};

export const updateStudentApi = async (student) => {
  const data = await getStudentsApi();
  const updated = data.map((s) =>
    s.id === student.id ? student : s
  );

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return student;
};

export const deleteStudentApi = async (id) => {
  const data = await getStudentsApi();
  const updated = data.filter((s) => s.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return id;
};