import React, { useState } from "react";
import { DEPARTMENTS, createStudent } from "./data/initialStudents";

function StudentForm({ students, setStudents, onClose }) {
  const [name, setName] = useState("");
  const [marks, setMarks] = useState("");
  const [attendance, setAttendance] = useState("");
  const [department, setDepartment] = useState("IT");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !marks || !attendance) return;

    const newStudent = createStudent({
      name,
      department,
      marks: Number(marks),
      attendance: Number(attendance),
    });

    setStudents([...students, newStudent]);

    setName("");
    setMarks("");
    setAttendance("");
    setDepartment("IT");
    onClose?.();
  };

  return (
<div className="bg-transparent">
      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-3">
        <input
          className="border border-gray-300 p-2 rounded bg-white text-gray-800"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <select
          className="border border-gray-300 p-2 rounded bg-white text-gray-800"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        >
          {DEPARTMENTS.map((d) => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>
        <input
          className="border border-gray-300 p-2 rounded bg-white text-gray-800"
          placeholder="Marks"
          type="number"
          value={marks}
          onChange={(e) => setMarks(e.target.value)}
        />
        <input
          className="border border-gray-300 p-2 rounded bg-white text-gray-800"
          placeholder="Attendance %"
          type="number"
          min={0}
          max={100}
          value={attendance}
          onChange={(e) => setAttendance(e.target.value)}
        />
        <div className="flex gap-2 justify-end pt-2">
          {onClose && (
            <button type="button" onClick={onClose} className="px-4 py-2 rounded border border-gray-300 text-gray-700 hover:bg-gray-100">
              Cancel
            </button>
          )}
          <button type="submit" className="px-4 py-2 rounded bg-green-500 text-white hover:bg-green-600">
            Add Student
          </button>
        </div>
      </form>
    </div>
  );
}

export default StudentForm;
