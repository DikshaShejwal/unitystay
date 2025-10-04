import React, { useState, useEffect, useMemo } from "react";

export default function Attendance() {
  const [attendance, setAttendance] = useState({});

  // Stable key for today's date
  const todayKey = useMemo(() => new Date().toDateString(), []);

  // Load attendance from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(todayKey);
    if (saved) {
      setAttendance(JSON.parse(saved));
    }
  }, [todayKey]);

  // Save attendance when updated
  useEffect(() => {
    localStorage.setItem(todayKey, JSON.stringify(attendance));
  }, [attendance, todayKey]);

  const students = ["Aman", "Diksha", "Rahul", "Sneha"];

  const markPresent = (student) => {
    setAttendance((prev) => ({ ...prev, [student]: "Present" }));
  };

  const markAbsent = (student) => {
    setAttendance((prev) => ({ ...prev, [student]: "Absent" }));
  };

  return (
 <div className="min-h-screen bg-gradient-to-r from-indigo-600 to-purple-700 px-6 py-10 text-white">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-indigo-700 mb-6 text-center">
          Attendance - {todayKey}
        </h1>

        <div className="space-y-4">
          {students.map((student) => (
            <div
              key={student}
              className="flex items-center justify-between bg-gradient-to-r from-indigo-50 to-blue-50 shadow rounded-xl p-4 hover:shadow-md transition"
            >
              <span className="font-medium text-gray-800">{student}</span>
              <div className="flex gap-3">
                <button
                  onClick={() => markPresent(student)}
                  className={`px-4 py-2 rounded-lg text-white font-medium transition ${
                    attendance[student] === "Present"
                      ? "bg-green-600"
                      : "bg-green-500 hover:bg-green-600"
                  }`}
                >
                  Present
                </button>
                <button
                  onClick={() => markAbsent(student)}
                  className={`px-4 py-2 rounded-lg text-white font-medium transition ${
                    attendance[student] === "Absent"
                      ? "bg-red-600"
                      : "bg-red-500 hover:bg-red-600"
                  }`}
                >
                  Absent
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 bg-gray-50 rounded-xl p-5 shadow-inner">
          <h2 className="text-xl font-semibold text-indigo-700 mb-3">
            Saved Attendance
          </h2>
          <pre className="bg-white p-4 rounded-lg text-sm text-gray-700 overflow-x-auto shadow">
            {JSON.stringify(attendance, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  );
}
