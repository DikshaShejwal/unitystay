import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function useUrgentNotice() {
  const [urgent, setUrgent] = useState(null);
  useEffect(() => {
    const check = () => {
      const n = JSON.parse(localStorage.getItem("unity_notice") || "null");
      if (n && n.urgent) setUrgent(n);
      else setUrgent(null);
    };
    check();
    const id = setInterval(check, 1500);
    return () => clearInterval(id);
  }, []);
  return urgent;
}

export default function Dashboard() {
  const urgent = useUrgentNotice();
  const user = JSON.parse(localStorage.getItem("unity_current_user") || "null");

  // ✅ Role handling (fallback to student)
  const role =
    user?.role || localStorage.getItem("role") || "student";

  const navigate = useNavigate();

  // ✅ Rector/Worker-only restrictions
  const restrictedForStudents = ["/features/emergency-alert"]; // rector/worker only

  const features = [
    { title: "Room Allocation", to: "/features/room-allocation", color: "from-indigo-500 to-purple-500" },
    { title: "Mess Management", to: "/features/mess-management", color: "from-amber-400 to-amber-600" },
    { title: "Attendance", to: "/features/attendance", color: "from-green-400 to-teal-500" },
    { title: "Voting & Polls", to: "/features/voting-polls", color: "from-pink-400 to-pink-600" },
    { title: "Events", to: "/features/events", color: "from-indigo-400 to-indigo-600" },
    { title: "Forums & Discussions", to: "/features/study-groups", color: "from-emerald-400 to-emerald-600" },
    { title: "Complaints", to: "/features/complaints", color: "from-red-400 to-red-600" },
    { title: "Notice Board", to: "/features/notice-board", color: "from-blue-400 to-blue-600" },
    { title: "Lost & Found", to: "/features/lost-found", color: "from-indigo-400 to-indigo-600" },
    { title: "Leave Application", to: "/features/leave-application", color: "from-emerald-400 to-emerald-600" },
    { title: "Chatbot", to: "/features/chatbot", color: "from-purple-400 to-purple-600" },
    { title: "Emergency Alerts", to: "/features/emergency-alert", color: "from-orange-400 to-red-500" },
  ];

  const handleFeatureClick = (to) => {
    if (role === "student" && restrictedForStudents.includes(to)) {
      alert("⛔ You don’t have access to this feature. Rector/Worker only.");
    } else {
      navigate(to);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-600 to-purple-700 px-6 py-10 text-white">
      {/* Header */}
      <header className="flex items-center justify-between max-w-6xl mx-auto mb-8">
        <div>
          <h1 className="text-3xl font-bold text-indigo-100">UnityStay Dashboard</h1>
          <p className="text-gray-200">
            Welcome {user?.name || "Student"} ({role})
          </p>
        </div>
        <div className="space-x-4">
          <Link
            to="/"
            className="px-4 py-2 bg-white text-indigo-600 rounded-lg shadow hover:bg-gray-100 transition"
          >
            Home
          </Link>
          <button
            onClick={() => {
              localStorage.removeItem("unity_current_user");
              localStorage.removeItem("token");
              localStorage.removeItem("role");
              window.location.href = "/";
            }}
            className="px-4 py-2 bg-amber-400 text-indigo-900 font-semibold rounded-lg shadow hover:bg-amber-500 transition"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Urgent Notice */}
      {urgent && (
        <div className="max-w-6xl mx-auto mb-6 p-4 rounded-lg bg-red-100 border-l-4 border-red-500 shadow text-black">
          <strong className="text-red-700">🚨 URGENT:</strong> {urgent.title} — {urgent.message}
        </div>
      )}

      {/* Features */}
      <main className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <button
              key={i}
              onClick={() => handleFeatureClick(f.to)}
              className={`p-6 text-center bg-gradient-to-br ${f.color} text-white rounded-2xl shadow-lg hover:shadow-2xl transition`}
            >
              <h4 className="text-lg font-semibold mb-2">{f.title}</h4>
              <p className="text-sm opacity-90">Open {f.title} tools & actions</p>
            </button>
          ))}
        </div>
      </main>
    </div>
  );
}
