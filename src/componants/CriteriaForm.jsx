import React from "react";

function CriteriaForm({ passMarks, setPassMarks, minAttendance, setMinAttendance }) {
  return (
<div className="bg-gray-800 p-4 rounded shadow-lg">
      <h2 className="text-xl font-semibold text-blue-600 mb-3">
        Evaluation Criteria
      </h2>

      <div className="flex gap-4">
        <input
          type="number"
          className="border p-2 rounded w-1/2"
          value={passMarks}
          onChange={(e) => setPassMarks(e.target.value)}
          placeholder="Pass Marks"
        />
        <input
          type="number"
          className="border p-2 rounded w-1/2"
          value={minAttendance}
          onChange={(e) => setMinAttendance(e.target.value)}
          placeholder="Min Attendance"
        />
      </div>
    </div>
  );
}

export default CriteriaForm;
