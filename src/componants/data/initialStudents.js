export const DEPARTMENTS = ["IT", "CSE", "ECE", "CSBS", "MECH", "ISE", "CIVIL"];

export const SUBJECTS = ["Maths", "Science", "English"];

// Attendance status: Regular >= 75%, At Risk 65% to <75%, Chronic Defaulter < 65%
export const getAttendanceStatus = (attendance) => {
  if (attendance >= 75) return "Regular";
  if (attendance >= 65) return "At Risk";
  return "Chronic Defaulter";
};

const generateId = () => {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `stu_${Date.now()}_${Math.random().toString(16).slice(2)}`;
};

export const createStudent = (partial) => {
  const {
    id,
    name,
    department = "IT",
    marks = 0,
    attendance,
    subjects,
    history,
    notes,
  } = partial;

  const baseAttendance =
    typeof attendance === "number" && !Number.isNaN(attendance)
      ? attendance
      : 0;

  const subjectList =
    Array.isArray(subjects) && subjects.length > 0
      ? subjects
      : SUBJECTS.map((sub) => ({
          name: sub,
          attendance: baseAttendance,
          marks,
        }));

  const overallAttendance =
    subjectList.length > 0
      ? subjectList.reduce((sum, s) => sum + (s.attendance || 0), 0) /
        subjectList.length
      : baseAttendance;

  return {
    id: id || generateId(),
    name,
    department,
    marks,
    attendance:
      typeof attendance === "number" && !Number.isNaN(attendance)
        ? attendance
        : Number(overallAttendance.toFixed(1)),
    subjects: subjectList,
    history: Array.isArray(history) ? history : [],
    notes: Array.isArray(notes) ? notes : [],
  };
};

export const initialStudents = [
  createStudent({ name: "Alice", marks: 82, attendance: 85, department: "IT" }),
  createStudent({ name: "Bob", marks: 70, attendance: 65, department: "CSE" }),
  createStudent({
    name: "Charlie",
    marks: 45,
    attendance: 40,
    department: "ECE",
  }),
  createStudent({
    name: "David",
    marks: 78,
    attendance: 78,
    department: "CSBS",
  }),
  createStudent({
    name: "Eva",
    marks: 48,
    attendance: 45,
    department: "MECH",
  }),
];

