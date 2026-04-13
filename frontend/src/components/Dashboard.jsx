// acadian/frontend/src/components/Dashboard.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [email] = useState(localStorage.getItem("email") || "Unknown");

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const response = await fetch("http://127.0.0.1:5000/api/students");
      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      const data = await response.json();
      console.log("Backend students:", data);

      setStudents(data);
    } catch (error) {
      console.error("Error fetching students:", error);
    } finally {
      setLoading(false);
    }
  };

  // Filter: uses `student`, not `s`
  const filteredStudents = students.filter((student) =>
    filter === "all" ||
    student.dropout_risk?.toLowerCase() === filter.toLowerCase()
  );

  // Risk badges
  const riskBadges = {
    Low: "bg-green-100 text-green-800 border-green-200",
    Medium: "bg-blue-100 text-blue-800 border-blue-200",
    High: "bg-red-100 text-red-800 border-red-200",
    Critical: "bg-red-200 text-red-800 border-red-300",
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Student Dashboard
          </h1>
          <button
            onClick={fetchStudents}
            className="mt-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            🔄 Refresh Data
          </button>
        </div>

        {/* Filter */}
        <div className="mb-8 flex flex-wrap gap-3">
          {["all", "Low", "Medium", "High", "Critical"].map((risk) => (
            <button
              key={risk}
              onClick={() => setFilter(risk)}
              className={`px-6 py-3 rounded-xl font-semibold transition-all shadow-lg ${
                filter === risk
                  ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-blue-500/50"
                  : "bg-white text-gray-700 hover:bg-gray-50 hover:shadow-xl border border-gray-200"
              }`}
            >
              {risk === "all" ? "All Students" : risk}
              {/* Removed the (0) counter here */}
            </button>
          ))}
        </div>

        {/* Students Table */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          {loading ? (
            <div className="p-16 text-center">
              <div className="inline-block animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-lg text-gray-600">Loading students...</p>
            </div>
          ) : filteredStudents.length === 0 ? (
            <div className="p-16 text-center">
              <div className="w-24 h-24 mx-auto bg-gray-100 rounded-2xl flex items-center justify-center mb-6">
                <svg
                  className="w-12 h-12 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1}
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                No students match filter
              </h3>
              <p className="text-gray-500 text-lg">
                Try changing the risk filter above
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full divide-y divide-gray-200">
                <thead className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white">
                  <tr>
                    <th className="px-8 py-4 text-left text-sm font-bold uppercase tracking-wider">
                      Student Details
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-bold uppercase tracking-wider">
                      Academic
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-bold uppercase tracking-wider">
                      Attendance
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-bold uppercase tracking-wider">
                      Risk Status
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-bold uppercase tracking-wider">
                      Contact
                    </th>
                    <th className="px-6 py-4 text-right text-sm font-bold uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredStudents.map((student, idx) => (
                    <tr
                      key={student.student_id || idx}
                      className="hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-200 cursor-pointer group"
                      onClick={() => {
                        if (student.student_id) {
                          navigate(`/student/${String(student.student_id).trim()}`);
                        }
                      }}
                    >
                      {/* Student Details */}
                      <td className="px-8 py-6">
                        <div className="flex items-center space-x-4">
                          <div
                            className={`w-14 h-14 bg-gradient-to-br rounded-2xl flex items-center justify-center text-white font-bold text-lg shadow-lg ${
                              student.dropout_risk === "Critical"
                                ? "from-red-500 to-pink-500"
                                : student.dropout_risk === "High"
                                ? "from-red-500 to-orange-500"
                                : student.dropout_risk === "Medium"
                                ? "from-yellow-500 to-orange-500"
                                : "from-green-500 to-blue-500"
                            }`}
                          >
                            {student.student_name
                              ?.split(" ")
                              .map((n) => n[0])
                              .join("") || "S"}
                          </div>
                          <div>
                            <div className="font-bold text-lg text-gray-900 group-hover:text-blue-600 transition">
                              {student.student_name || "Unknown"}
                            </div>
                            <div className="text-sm text-gray-500">
                              {student.student_id || "N/A"}
                              <div className="text-xs text-gray-400">
                                {student.current_year} - {student.batch_label || "N/A"}
                              </div>
                            </div>
                            <div className="text-xs text-gray-400">
                              {student.department || "N/A"}
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* Academic */}
                      <td className="px-6 py-6">
                        <div className="space-y-1">
                          <div className="font-semibold text-gray-900">
                            CGPA:{" "}
                            {typeof student.overall_cgpa === "number" && !isNaN(student.overall_cgpa)
                              ? student.overall_cgpa.toFixed(2)
                              : "N/A"}
                          </div>
                          <div className="text-sm text-gray-600">
                            Semester:{" "}
                            {student.current_semester !== null &&
                            student.current_semester !== undefined
                              ? student.current_semester
                              : "N/A"}
                          </div>
                        </div>
                      </td>

                      {/* Attendance */}
                      <td className="px-6 py-6">
                        <div className="space-y-1">
                          <div className="font-semibold text-gray-900">
                            {student.attendance_percent?.toFixed
                              ? student.attendance_percent.toFixed(1)
                              : "N/A"}
                            %
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className={`bg-gradient-to-r from-green-400 to-blue-500 h-2 rounded-full transition-all duration-500 ${
                                (student.attendance_percent || 0) > 85
                                  ? "w-4/5"
                                  : (student.attendance_percent || 0) > 70
                                  ? "w-3/5"
                                  : "w-1/5"
                              }`}
                            />
                          </div>
                        </div>
                      </td>

                      {/* Risk Status */}
                      <td className="px-6 py-6">
                        <div
                          className={`px-4 py-2 rounded-2xl font-bold shadow-lg border-2 ${
                            riskBadges[student.dropout_risk] ||
                            "bg-gray-100 text-gray-800 border-gray-200"
                          }`}
                        >
                          {student.dropout_risk || "Low"}
                        </div>
                        <div className="mt-1 text-sm text-gray-600">
                          Score: {((student.risk_score || 0) * 100).toFixed(1)}%
                        </div>
                      </td>

                      {/* Contact */}
                      <td className="px-6 py-6">
                        <div className="space-y-1 text-sm">
                          <div className="font-medium text-gray-900 truncate max-w-[140px]">
                            {student.email || "N/A"}
                          </div>
                          <div className="text-gray-500">
                            {student.contact || "N/A"}
                          </div>
                        </div>
                      </td>

                      {/* Actions */}
                      <td className="px-6 py-6 text-right">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            navigate(`/student/${student.student_id}`);
                          }}
                          className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-2 rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
                        >
                          View Details →
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* ✅ Only one place for counts: bottom stats */}
          {!loading && (
            <div className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50 border-t border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-5 gap-6 text-center">
                <div>
                  <div className="text-2xl font-bold text-gray-900">
                    {students.length}
                  </div>
                  <div className="text-sm text-gray-600">All Students</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-green-600">
                    {students.filter(
                      (student) => student.dropout_risk === "Low"
                    ).length}
                  </div>
                  <div className="text-sm text-gray-600">Low</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-blue-600">
                    {students.filter(
                      (student) => student.dropout_risk === "Medium"
                    ).length}
                  </div>
                  <div className="text-sm text-gray-600">Medium</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-orange-600">
                    {students.filter(
                      (student) => student.dropout_risk === "High"
                    ).length}
                  </div>
                  <div className="text-sm text-gray-600">High</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-red-600">
                    {students.filter(
                      (student) => student.dropout_risk === "Critical"
                    ).length}
                  </div>
                  <div className="text-sm text-gray-600">Critical</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}