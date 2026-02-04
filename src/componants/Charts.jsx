import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
} from "recharts";
import { DEPARTMENTS } from "./data/initialStudents";

const Charts = ({ students }) => {
  const levelData = [
    { name: "Excellent", value: students.filter(s => s.level === "Excellent").length },
    { name: "Good", value: students.filter(s => s.level === "Good").length },
    { name: "At Risk", value: students.filter(s => s.level === "At Risk").length },
    { name: "Critical", value: students.filter(s => s.level === "Critical").length }
  ];

  const departmentData = DEPARTMENTS.map((d) => ({
    name: d,
    count: students.filter((s) => (s.department || "IT") === d).length,
  }));

  return (
<div className="bg-gray-800 p-4 rounded shadow-lg">
      <h2 className="text-xl font-semibold text-blue-600 mb-4">
        Visual Performance Analysis
      </h2>

      <div className="flex flex-wrap justify-center gap-6">
        <BarChart width={400} height={250} data={departmentData}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="count" fill="#2563eb" name="Students" />
        </BarChart>

        <PieChart width={300} height={250}>
          <Pie
            data={levelData}
            dataKey="value"
            nameKey="name"
            outerRadius={80}
            fill="#111827"
            label
          />
          <Tooltip />
        </PieChart>
      </div>
    </div>
  );
};

export default Charts;
