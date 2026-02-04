function Insights({ students }) {
  const avgMarks =
    students.length
      ? students.reduce((sum, s) => sum + Number(s.marks), 0) / students.length
      : 0;

  const lowAttendanceCount = students.filter(
    (s) => s.attendance < 65
  ).length;

  return (
    <div className="bg-gray-800 p-4 rounded shadow-lg">
      <h2 className="text-xl font-semibold text-blue-400 mb-2">
        Performance Insights
      </h2>

      <p>📊 Average Marks: <b>{avgMarks.toFixed(2)}</b></p>
      <p>⚠ Students with Low Attendance: <b>{lowAttendanceCount}</b></p>
    </div>
  );
}
export default Insights;