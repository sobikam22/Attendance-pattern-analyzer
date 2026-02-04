import React from "react";
import { getAttendanceStatus } from "./data/initialStudents";

function AttendanceOverview({ students }) {
  const regular = students.filter((s) => getAttendanceStatus(s.attendance) === "Regular").length;
  const atRisk = students.filter((s) => getAttendanceStatus(s.attendance) === "At Risk").length;
  const chronic = students.filter((s) => getAttendanceStatus(s.attendance) === "Chronic Defaulter").length;
  const total = students.length;
  const pct = (n) => (total ? Math.round((n / total) * 100) : 0);

  return (
    <div className="bg-white p-5 rounded-lg shadow">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Attendance Overview</h2>
      <div className="flex flex-wrap gap-3">
        <div className="flex-1 min-w-[120px] bg-green-500 text-white rounded-lg p-4 text-center">
          <div className="text-2xl font-bold">{pct(regular)}%</div>
          <div className="text-sm opacity-90">Regular Students</div>
        </div>
        <div className="flex-1 min-w-[120px] bg-amber-500 text-white rounded-lg p-4 text-center">
          <div className="text-2xl font-bold">{pct(atRisk)}%</div>
          <div className="text-sm opacity-90">At Risk Students</div>
        </div>
        <div className="flex-1 min-w-[120px] bg-red-500 text-white rounded-lg p-4 text-center">
          <div className="text-2xl font-bold">{pct(chronic)}%</div>
          <div className="text-sm opacity-90">Chronic Defaulters</div>
        </div>
      </div>
    </div>
  );
}

export default AttendanceOverview;
