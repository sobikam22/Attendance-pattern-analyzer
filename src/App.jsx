import "./App.css";
import React, { useState } from "react";
import Login, { getStoredUser, setStoredUser } from "./componants/Login";
import StudentForm from "./componants/StudentForm";
import { initialStudents, createStudent } from "./componants/data/initialStudents";
import AttendanceOverview from "./componants/AttendanceOverview";
import AttendanceByStudentChart from "./componants/AttendanceByStudentChart";
import AtRiskDefaultersTable from "./componants/AtRiskDefaultersTable";

function App() {
  const [user, setUser] = useState(() => getStoredUser());
  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem("students");
    const raw = saved ? JSON.parse(saved) : initialStudents;
    return Array.isArray(raw) ? raw.map((s) => createStudent(s)) : [];
  });
  const [showAddModal, setShowAddModal] = useState(false);
  const [showMarkAttendanceModal, setShowMarkAttendanceModal] = useState(false);

  const persistStudents = (next) => {
    setStudents(next);
    localStorage.setItem("students", JSON.stringify(next));
  };

  const handleLogout = () => {
    setStoredUser(null);
    setUser(null);
  };

  const studentsWithDepartment = students.map((s) => ({
    ...s,
    department: s.department || "IT",
  }));

  const isMentor = user?.role === "mentor";

  if (!user) {
    return <Login onLogin={setUser} />;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Blue header */}
      <header className="bg-blue-600 text-white px-6 py-4 flex items-center justify-between shadow">
        <h1 className="text-xl font-bold">Intelligent Attendance Pattern Analyzer</h1>
        <div className="flex items-center gap-4">
          <span className="text-sm opacity-90">
            {user.email} <span className="font-medium">({user.role})</span>
          </span>
          <button
            type="button"
            className="px-4 py-2 rounded bg-blue-700 hover:bg-blue-800 text-sm font-medium"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-6">
        {/* Action buttons - only for mentor */}
        {isMentor && (
          <div className="flex gap-3 mb-6">
            <button
              type="button"
              className="px-5 py-2.5 rounded-lg font-medium bg-green-500 hover:bg-green-600 text-white shadow"
              onClick={() => setShowAddModal(true)}
            >
              Add Student
            </button>
            <button
              type="button"
              className="px-5 py-2.5 rounded-lg font-medium bg-blue-500 hover:bg-blue-600 text-white shadow"
              onClick={() => setShowMarkAttendanceModal(true)}
            >
              Mark Attendance
            </button>
          </div>
        )}
        {!isMentor && (
          <p className="text-gray-600 text-sm mb-6">
            View-only access. You can see attendance overview and student data but cannot add or edit.
          </p>
        )}

        {/* Dashboard cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <AttendanceOverview students={studentsWithDepartment} />
          <AttendanceByStudentChart students={studentsWithDepartment} />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="lg:col-span-2">
            <AtRiskDefaultersTable
              students={studentsWithDepartment}
              canDelete={isMentor}
              onDelete={
                isMentor
                  ? (student) => {
                      const idx = students.findIndex((s) =>
                        s.id && student.id ? s.id === student.id : s.name === student.name
                      );
                      if (idx !== -1) {
                        persistStudents(students.filter((_, i) => i !== idx));
                      }
                    }
                  : undefined
              }
            />
          </div>
        </div>
      </main>

      {/* Add Student modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-lg w-full p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold text-gray-800">Add Student</h2>
              <button
                type="button"
                className="text-gray-500 hover:text-gray-700 text-2xl leading-none"
                onClick={() => setShowAddModal(false)}
              >
                ×
              </button>
            </div>
            <StudentForm
              students={students}
              setStudents={persistStudents}
              onClose={() => setShowAddModal(false)}
            />
          </div>
        </div>
      )}

      {/* Mark Attendance modal */}
      {showMarkAttendanceModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold text-gray-800">Mark Attendance</h2>
              <button
                type="button"
                className="text-gray-500 hover:text-gray-700 text-2xl leading-none"
                onClick={() => setShowMarkAttendanceModal(false)}
              >
                ×
              </button>
            </div>
            <MarkAttendanceForm
              students={students}
              setStudents={persistStudents}
              onClose={() => setShowMarkAttendanceModal(false)}
            />
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-gray-800 mt-10 p-6 text-gray-300">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-lg font-semibold text-blue-400 mb-2">About This Project</h2>
          <p className="text-sm">
            Intelligent Attendance Pattern Analyzer is an AI-inspired web application
            designed to analyze attendance patterns, detect risk, and highlight chronic defaulters.
          </p>
          <p className="mt-3 text-sm">
            Developed by <span className="font-semibold text-white">Sobika M</span>
          </p>
          <p className="text-sm">
            📧 Email:{" "}
            <a href="mailto:sobikam22@gmail.com" className="text-blue-400 hover:underline">
              sobikam22@gmail.com
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

function MarkAttendanceForm({ students, setStudents, onClose }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [status, setStatus] = useState(""); // "present" | "absent"
  const [subjectIndex, setSubjectIndex] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!status) return;
    const current = students[selectedIndex];
    const subjects = Array.isArray(current.subjects) ? [...current.subjects] : [];
    const targetSubject =
      subjects.length > 0 ? subjects[subjectIndex] || subjects[0] : null;

    let newAttendance = current.attendance;
    let newSubjectAttendance = targetSubject ? targetSubject.attendance : null;

    if (status === "present") {
      if (newSubjectAttendance != null) {
        newSubjectAttendance = Math.min(100, newSubjectAttendance + 5);
      }
      newAttendance = Math.min(100, current.attendance + 5);
    } else {
      if (newSubjectAttendance != null) {
        newSubjectAttendance = Math.max(0, newSubjectAttendance - 5);
      }
      newAttendance = Math.max(0, current.attendance - 5);
    }

    if (targetSubject && newSubjectAttendance != null) {
      subjects[subjectIndex] = {
        ...targetSubject,
        attendance: newSubjectAttendance,
      };
      // Recalculate overall attendance from subjects
      const avg =
        subjects.reduce((sum, s) => sum + (s.attendance || 0), 0) /
        subjects.length;
      newAttendance = Number(avg.toFixed(1));
    }

    const now = new Date().toISOString();

    const next = students.map((s, i) =>
      i === selectedIndex
        ? {
            ...s,
            attendance: newAttendance,
            subjects: subjects.length ? subjects : s.subjects,
            history: [
              ...(s.history || []),
              {
                timestamp: now,
                type: status === "present" ? "Present" : "Absent",
                subject: targetSubject ? targetSubject.name : "Overall",
                delta: status === "present" ? +5 : -5,
                newAttendance,
              },
            ],
          }
        : s
    );
    setStudents(next);
    setStatus("");
    onClose();
  };

  if (students.length === 0) {
    return (
      <p className="text-gray-500 text-sm">No students. Add students first.</p>
    );
  }

  const current = students[selectedIndex];

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Student</label>
        <select
          className="w-full border border-gray-300 rounded-lg p-2 bg-white"
          value={selectedIndex}
          onChange={(e) => {
            setSelectedIndex(Number(e.target.value));
            setStatus("");
            setSubjectIndex(0);
          }}
        >
          {students.map((s, i) => (
            <option key={i} value={i}>{s.name} ({s.attendance}%)</option>
          ))}
        </select>
      </div>
      {Array.isArray(current.subjects) && current.subjects.length > 0 && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
          <select
            className="w-full border border-gray-300 rounded-lg p-2 bg-white"
            value={subjectIndex}
            onChange={(e) => setSubjectIndex(Number(e.target.value))}
          >
            {current.subjects.map((sub, i) => (
              <option key={sub.name} value={i}>
                {sub.name} ({sub.attendance}%)
              </option>
            ))}
          </select>
        </div>
      )}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Mark as</label>
        <select
          className="w-full border border-gray-300 rounded-lg p-2 bg-white"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="">Select...</option>
          <option value="present">Present</option>
          <option value="absent">Absent</option>
        </select>
        <p className="text-xs text-gray-500 mt-1">
          Present: +5% attendance · Absent: −5% attendance
        </p>
      </div>
      <div className="flex gap-2 justify-end">
        <button type="button" onClick={onClose} className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50">
          Cancel
        </button>
        <button
          type="submit"
          disabled={!status}
          className="px-4 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Update
        </button>
      </div>
    </form>
  );
}

export default App;
