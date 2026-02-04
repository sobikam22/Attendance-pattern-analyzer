import React from "react";
import { getAttendanceStatus } from "./data/initialStudents";

function AtRiskDefaultersTable({ students, onDelete, canDelete }) {
  const filtered = students.filter((s) => {
    const status = getAttendanceStatus(s.attendance);
    return status === "At Risk" || status === "Chronic Defaulter";
  });

  const badgeClass = (status) => {
    if (status === "At Risk") return "bg-amber-500 text-white px-2 py-1 rounded text-sm font-medium";
    return "bg-red-500 text-white px-2 py-1 rounded text-sm font-medium";
  };

  const colSpan = canDelete ? 4 : 3;

  return (
    <div className="bg-white p-5 rounded-lg shadow">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">At Risk & Defaulters</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-gray-200 text-gray-600 text-sm">
              <th className="pb-2 font-medium">Student Name</th>
              <th className="pb-2 font-medium">Attendance %</th>
              <th className="pb-2 font-medium">Status</th>
              {canDelete && <th className="pb-2 font-medium">Delete</th>}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={colSpan} className="py-4 text-gray-500 text-sm">
                  No at-risk or chronic defaulters.
                </td>
              </tr>
            ) : (
              filtered.map((s, i) => {
                const status = getAttendanceStatus(s.attendance);
                return (
                  <tr key={i} className="border-b border-gray-100">
                    <td className="py-3 text-gray-800">{s.name}</td>
                    <td className="py-3 text-gray-700">{s.attendance}%</td>
                    <td className="py-3">
                      <span className={badgeClass(status)}>{status}</span>
                    </td>
                    {canDelete && (
                      <td className="py-3">
                        <button
                          type="button"
                          onClick={() => onDelete?.(s)}
                          className="text-red-600 hover:text-red-700 font-medium text-sm"
                        >
                          Delete
                        </button>
                      </td>
                    )}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AtRiskDefaultersTable;
