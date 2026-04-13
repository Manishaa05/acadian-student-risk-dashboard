// acadian/frontend/src/components/StudentDetail.jsx - CLEAN FONTS + ORIGINAL COLORS
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function StudentDetail() {
  const { studentId } = useParams();
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStudent = async () => {
      setLoading(true);
      try {
        const res = await fetch(`http://127.0.0.1:5000/api/student/${studentId}`);
        if (!res.ok) throw new Error("Not found");
        const data = await res.json();
        setStudent(data.student);
      } catch {
        setError("Server offline");
      } finally {
        setLoading(false);
      }
    };
    fetchStudent();
  }, [studentId]);

  if (loading) return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-50 flex items-center justify-center">
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        className="w-20 h-20 border-4 border-indigo-200 border-t-indigo-600 rounded-full shadow-xl"
      />
    </div>
  );

  if (error || !student) return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-50 flex items-center justify-center p-8">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-3xl p-12 shadow-2xl max-w-md w-full border border-gray-200 text-center"
      >
        <motion.div 
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="w-24 h-24 bg-gradient-to-br from-red-400 to-pink-400 rounded-3xl mx-auto mb-8 shadow-2xl flex items-center justify-center text-3xl"
        >
          ❌
        </motion.div>
        <h1 className="text-3xl font-bold text-gray-900 mb-4 leading-tight">Student Not Found</h1>
        <p className="text-gray-600 mb-8 font-medium">{error}</p>
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate("/dashboard")}
          className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white px-10 py-4 rounded-3xl font-bold shadow-xl hover:shadow-2xl transition-all"
        >
          ← Back to Dashboard
        </motion.button>
      </motion.div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-50 py-12 px-6">
      <div className="max-w-6xl mx-auto space-y-10">
        {/* HEADER - ORIGINAL COLORS + CLEAN FONTS */}
        <motion.div 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-white/90 backdrop-blur-xl rounded-3xl p-10 shadow-2xl border border-white/60"
        >
          <div className="flex flex-col lg:flex-row gap-8 items-start lg:items-center">
            <div className="flex items-center gap-6 flex-1">
              <motion.div 
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ repeat: Infinity, duration: 3 }}
                className="relative w-24 h-24 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-3xl shadow-2xl flex items-center justify-center text-2xl font-bold text-white border-4 border-white/30"
              >
                {student.student_name.split(" ")[0][0]}{student.student_name.split(" ").pop()?.[0]}
              </motion.div>
              <div className="space-y-3">
                <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight tracking-tight">
                  {student.student_name}
                </h1>
                <div className="flex flex-wrap gap-6 text-lg text-gray-600 font-medium">
                  <span className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-indigo-500 rounded-full"></div>
                    {student.department} • {student.batch_label}
                  </span>
                  <span>Semester {student.current_semester}</span>
                  <span className="font-mono bg-indigo-100 px-4 py-1 rounded-2xl text-sm font-semibold text-indigo-800">
                    {student.student_id}
                  </span> 
                </div>
              </div>
            </div>
            <div className={`px-6 py-3 rounded-2xl font-semibold text-lg shadow-lg border flex items-center gap-2 ${
              student.dropout_risk?.risk_level === "Critical" ? "bg-gradient-to-r from-red-500 to-pink-500 text-white border-red-400 shadow-red-500/50" :
              student.dropout_risk?.risk_level === "High" ? "bg-gradient-to-r from-orange-500 to-red-500 text-white border-orange-400 shadow-orange-500/50" :
              student.dropout_risk?.risk_level === "Medium" ? "bg-gradient-to-r from-yellow-400 to-orange-400 text-gray-900 border-yellow-300 shadow-yellow-400/50" :
              "bg-gradient-to-r from-emerald-500 to-teal-500 text-white border-emerald-400 shadow-emerald-500/50"
            }`}>
              {student.dropout_risk?.risk_level || "Low"} Risk
              <span className="text-sm font-normal">({Math.round((student.dropout_risk?.risk_score || 0) * 100)}%)</span>
            </div>
          </div>
        </motion.div>

        {/* MAIN CONTENT */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* ACADEMIC EXCELLENCE */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white/90 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/60"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-8 tracking-tight flex items-center gap-3">
              📚 Academic Excellence
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gradient-to-r from-indigo-50 to-blue-50/50">
                    <th className="p-4 text-left font-semibold text-gray-800 rounded-tl-2xl border-b">Subject</th>
                    <th className="p-4 text-center font-semibold text-gray-800 border-b">Assign</th>
                    <th className="p-4 text-center font-semibold text-gray-800 border-b">Internal</th>
                    <th className="p-4 text-center font-semibold text-gray-800 rounded-tr-2xl border-b">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {student.subjects?.slice(0, 8).map((sub, i) => (
                    <motion.tr 
                      key={i}
                      whileHover={{ backgroundColor: "rgba(79, 70, 229, 0.08)" }}
                      className="border-b border-gray-100 hover:bg-indigo-50/50 transition-colors duration-150"
                    >
                      <td className="p-4 font-medium text-gray-900 max-w-52 truncate">{sub.subject_name || `Subject ${i+1}`}</td>
                      <td className="p-4 text-center font-semibold text-blue-600">{sub.assignment_score?.toFixed(1) || 0}</td>
                      <td className="p-4 text-center font-semibold text-purple-600">{sub.internal_score?.toFixed(1) || 0}</td>
                      <td className="p-4 text-center font-bold text-emerald-600 text-lg">
                        {((sub.assignment_score || 0) + (sub.internal_score || 0)).toFixed(1)}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* HOLISTIC DEVELOPMENT */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white/90 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/60 space-y-6"
          >
            <h2 className="text-2xl font-bold text-gray-900 tracking-tight flex items-center gap-3">
              🚀 Holistic Development
            </h2>
            
            {/* Attendance */}
            <div className="p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-3xl border border-blue-100">
              <h3 className="font-semibold text-lg text-blue-900 mb-4 flex items-center gap-2">📋 Attendance Pulse</h3>
              <div className="space-y-3">
                {student.attendance?.slice(0, 4).map((att, i) => (
                  <div key={i} className="flex justify-between items-center p-4 bg-white/70 rounded-2xl shadow-sm hover:shadow-md transition-all">
                    <span className="font-medium text-gray-900">{att.status}</span>
                    <div className="text-xl font-bold text-blue-700">{att.attendance_percent?.toFixed(0)}%</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Engagement */}
            <div className="p-6 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-3xl border border-emerald-100">
              <h3 className="font-semibold text-lg text-emerald-900 mb-6 flex items-center gap-2">🎯 Campus Engagement</h3>
              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="p-4 bg-white/80 rounded-2xl shadow-sm hover:shadow-md transition-all">
                  <div className="text-2xl font-bold text-emerald-600 mb-2">🎉</div>
                  <div className="text-xl font-bold text-gray-900">{student.engagement?.[0]?.events_participated || 0}</div>
                  <div className="text-xs font-medium text-gray-600 uppercase tracking-wide">Events</div>
                </div>
                <div className="p-4 bg-white/80 rounded-2xl shadow-sm hover:shadow-md transition-all">
                  <div className="text-2xl font-bold text-blue-600 mb-2">📖</div>
                  <div className="text-xl font-bold text-gray-900">{student.engagement?.[0]?.seminars_workshops || 0}</div>
                  <div className="text-xs font-medium text-gray-600 uppercase tracking-wide">Seminars</div>
                </div>
                <div className="p-4 bg-white/80 rounded-2xl shadow-sm hover:shadow-md transition-all">
                  <div className="text-2xl font-bold text-purple-600 mb-2">🏛️</div>
                  <div className="text-xl font-bold text-gray-900">{student.engagement?.[0]?.clubs || 0}</div>
                  <div className="text-xs font-medium text-gray-600 uppercase tracking-wide">Clubs</div>
                </div>
                <div className="p-4 bg-white/80 rounded-2xl shadow-sm hover:shadow-md transition-all">
                  <div className="text-2xl font-bold text-orange-600 mb-2">⚽</div>
                  <div className="text-xl font-bold text-gray-900">{student.engagement?.[0]?.sports || 0}</div>
                  <div className="text-xs font-medium text-gray-600 uppercase tracking-wide">Sports</div>
                </div>
                <div className="p-5 bg-white/80 rounded-2xl shadow-sm hover:shadow-md transition-all col-span-2">
                  <div className="text-2xl font-bold text-indigo-600 mb-2">💻</div>
                  <div className="text-xl font-bold text-gray-900">{student.engagement?.[0]?.hackathons_projects || 0}</div>
                  <div className="text-xs font-medium text-gray-600 uppercase tracking-wide">Hackathons & Projects</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* FOOTER ACTION */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center pt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate("/dashboard")}
            className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white px-12 py-6 rounded-3xl font-bold text-xl shadow-2xl hover:shadow-3xl transition-all duration-300 border-0"
          >
            ← Return to Dashboard
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}