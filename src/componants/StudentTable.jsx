import React from "react";

function StudentTable({ students, onDelete }) {

  const getColor = (level) => {
    if (level === "Excellent") return "text-green-600";
    if (level === "Good") return "text-blue-600";
    if (level === "At Risk") return "text-orange-600";
    return "text-red-600";
  };

  return (
    <div className="bg-gray-800 p-4 rounded shadow overflow-x-auto">
      <h2 className="text-xl font-semibold text-blue-600 mb-3">
        Student Analysis
      </h2>

      <table className="w-full border">
        <thead className="bg-gray-900">
          <tr>
            <th className="p-2">Name</th>
            <th className="p-2">Marks</th>
            <th className="p-2">Attendance</th>
            <th className="p-2">Department</th>
            <th className="p-2">Level</th>
            <th className="p-2">Recommendation</th>
            <th className="p-2">Action</th>

          </tr>
        </thead>
        <tbody>
          {students.map((s, i) => (
            <tr key={i} className="text-center border-t">
              <td className="p-2">{s.name}</td>
              <td className="p-2">{s.marks}</td>
              <td className="p-2">{s.attendance}%</td>
              <td className="p-2">{s.department}</td>
              <td className={`p-2 font-semibold ${getColor(s.level)}`}>
                {s.level}
              </td>
              <td className="p-2">{s.recommendation}</td>
              <td className="p-2">
  <button
    onClick={() => onDelete(i)}
    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
  >
    Delete
  </button>
</td>

            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentTable;
