import React, { useEffect, useState } from "react";

export default function LeaveApplication() {
  const [apps, setApps] = useState([]);

  useEffect(() => {
    setApps(JSON.parse(localStorage.getItem("unity_leaves") || "[]"));
  }, []);

  const apply = (e) => {
    e.preventDefault();
    const form = e.target;
    const from = form.from.value;
    const to = form.to.value;
    const reason = form.reason.value;
    const entry = { id: Date.now(), from, to, reason, status: "Pending" };
    const next = [entry, ...apps];
    setApps(next);
    localStorage.setItem("unity_leaves", JSON.stringify(next));
    form.reset();
    alert("Leave applied");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-indigo-900 to-purple-900 text-white p-6">
      <div className="max-w-3xl mx-auto">
        {/* Title */}
        <h2 className="text-3xl font-bold text-amber-300 drop-shadow">
          📝 Leave Application
        </h2>

        {/* Application Form */}
        <form
          onSubmit={apply}
          className="mt-6 bg-gradient-to-r from-indigo-800 to-purple-700 p-6 rounded-2xl shadow-lg space-y-3"
        >
          <input
            name="from"
            type="date"
            required
            className="w-full p-2 rounded text-black"
          />
          <input
            name="to"
            type="date"
            required
            className="w-full p-2 rounded text-black"
          />
          <textarea
            name="reason"
            required
            placeholder="Reason"
            className="w-full p-2 rounded text-black"
          />
          <button className="px-5 py-2 bg-amber-400 text-black font-semibold rounded-lg shadow hover:bg-amber-300 transition">
            Apply
          </button>
        </form>

        {/* Leave Applications List */}
        <div className="mt-8">
          <h3 className="text-xl font-semibold text-amber-300 mb-3">
            📌 Your Applications
          </h3>
          <ul className="space-y-3">
            {apps.map((a) => (
              <li
                key={a.id}
                className="bg-gradient-to-r from-gray-800 to-gray-700 p-4 rounded-xl shadow"
              >
                <div className="flex justify-between text-sm text-gray-300">
                  <span>
                    {a.from} → {a.to}
                  </span>
                  <span
                    className={`font-semibold ${
                      a.status === "Pending"
                        ? "text-yellow-400"
                        : a.status === "Approved"
                        ? "text-green-400"
                        : "text-red-400"
                    }`}
                  >
                    {a.status}
                  </span>
                </div>
                <div className="mt-2 text-gray-200">{a.reason}</div>
              </li>
            ))}
            {apps.length === 0 && (
              <div className="text-gray-400">No applications yet</div>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}
