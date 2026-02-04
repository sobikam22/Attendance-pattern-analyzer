import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { getAttendanceStatus } from "./data/initialStudents";

const barColor = (status) => {
  if (status === "Regular") return "#22c55e";
  if (status === "At Risk") return "#f59e0b";
  return "#ef4444";
};

function AttendanceByStudentChart({ students }) {
  const data = students.map((s) => ({
    name: s.name,
    attendance: s.attendance,
    status: getAttendanceStatus(s.attendance),
    fill: barColor(getAttendanceStatus(s.attendance)),
  }));

  return (
    <div className="bg-white p-5 rounded-lg shadow">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Attendance Percentage by Student</h2>
      <div className="h-[250px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <XAxis dataKey="name" tick={{ fontSize: 12 }} />
            <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />
            <Tooltip formatter={(value) => [`${value}%`, "Attendance"]} />
            <Bar dataKey="attendance" name="Attendance %" radius={[4, 4, 0, 0]}>
              {data.map((entry, index) => (
                <Cell key={index} fill={entry.fill} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default AttendanceByStudentChart;
