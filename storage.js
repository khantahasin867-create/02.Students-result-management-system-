const STORAGE_KEYS = {
  students: "resulthub_students",
  results: "resulthub_results",
};

const DEFAULT_DATA = {
  students: [
    { id: 1, roll: "101", name: "Arif Hossain", className: "Class 10", section: "Science-A", guardian: "Md. Rahim" },
    { id: 2, roll: "102", name: "Nusrat Jahan", className: "Class 10", section: "Science-A", guardian: "Kamrul Islam" },
    { id: 3, roll: "103", name: "Tanvir Ahmed", className: "Class 10", section: "Science-B", guardian: "Rafiqul Islam" },
    { id: 4, roll: "104", name: "Sumaiya Akter", className: "Class 9", section: "Commerce-A", guardian: "Abul Kalam" },
  ],
  results: [
    { id: 1, studentId: 1, exam: "Annual Exam 2026", bangla: 82, english: 78, math: 91, science: 86, ict: 90 },
    { id: 2, studentId: 2, exam: "Annual Exam 2026", bangla: 88, english: 84, math: 85, science: 89, ict: 92 },
    { id: 3, studentId: 3, exam: "Annual Exam 2026", bangla: 65, english: 70, math: 58, science: 62, ict: 75 },
    { id: 4, studentId: 4, exam: "Annual Exam 2026", bangla: 55, english: 48, math: 28, science: 52, ict: 64 },
  ],
};

const Storage = {
  init() {
    if (!localStorage.getItem(STORAGE_KEYS.students)) {
      localStorage.setItem(STORAGE_KEYS.students, JSON.stringify(DEFAULT_DATA.students));
    }
    if (!localStorage.getItem(STORAGE_KEYS.results)) {
      localStorage.setItem(STORAGE_KEYS.results, JSON.stringify(DEFAULT_DATA.results));
    }
  },
  getStudents() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.students) || "[]");
  },
  saveStudents(students) {
    localStorage.setItem(STORAGE_KEYS.students, JSON.stringify(students));
  },
  getResults() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.results) || "[]");
  },
  saveResults(results) {
    localStorage.setItem(STORAGE_KEYS.results, JSON.stringify(results));
  },
  resetAll() {
    localStorage.setItem(STORAGE_KEYS.students, JSON.stringify(DEFAULT_DATA.students));
    localStorage.setItem(STORAGE_KEYS.results, JSON.stringify(DEFAULT_DATA.results));
  },
};
