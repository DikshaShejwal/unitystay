import React from "react";

export default function EmergencyAlert() {
  const trigger = () => {
    const n = {
      id: Date.now(),
      title: "Emergency",
      message: "Medical emergency near Block A. Assist immediately!",
      urgent: true,
    };
    localStorage.setItem("unity_notice", JSON.stringify(n));
    alert("🚨 Emergency alert sent (demo)");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-indigo-900 to-purple-900 text-white p-6">
      <div className="max-w-3xl mx-auto bg-gradient-to-r from-red-700 to-red-500 p-6 rounded-2xl shadow-lg text-center">
        {/* Title */}
        <h2 className="text-3xl font-bold text-amber-300 drop-shadow">
          🚨 Emergency Alert System
        </h2>

        {/* Info */}
        <p className="mt-3 text-gray-200">
          Trigger an urgent alert (demo). In a real app, this would notify all
          users instantly through the server and push notifications.
        </p>

        {/* Button */}
        <div className="mt-6">
          <button
            onClick={trigger}
            className="px-6 py-3 bg-amber-400 text-black font-semibold rounded-xl shadow hover:bg-amber-300 transition"
          >
            Send Emergency Alert
          </button>
        </div>
      </div>
    </div>
  );
}
