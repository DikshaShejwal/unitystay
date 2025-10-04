import React, { useEffect, useState } from "react";

export default function NoticeBoard() {
  const [notices, setNotices] = useState([]);

  useEffect(() => {
    setNotices(JSON.parse(localStorage.getItem("unity_notices") || "[]"));
  }, []);

  const add = (e) => {
    e.preventDefault();
    const form = e.target;
    const title = form.title.value;
    const msg = form.msg.value;
    const urgent = form.urgent.checked;
    const n = { id: Date.now(), title, message: msg, urgent, when: new Date().toLocaleString() };
    const next = [n, ...notices];
    setNotices(next);
    localStorage.setItem("unity_notices", JSON.stringify(next));

    // also store an "unity_notice" for urgent quick-check by dashboard
    localStorage.setItem("unity_notice", JSON.stringify(n));
    form.reset();
    alert("Notice posted");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-indigo-100 p-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-indigo-700 mb-4 drop-shadow">📢 Notice Board</h2>

        <form onSubmit={add} className="bg-gradient-to-br from-indigo-200 to-purple-200 p-4 rounded-2xl shadow mb-6">
          <input
            name="title"
            required
            placeholder="Title"
            className="w-full p-2 border rounded mb-2"
          />
          <textarea
            name="msg"
            required
            placeholder="Message"
            className="w-full p-2 border rounded mb-2"
          />
          <label className="flex items-center gap-2">
            <input type="checkbox" name="urgent" /> Mark as urgent
          </label>
          <div className="mt-3">
            <button className="px-4 py-2 bg-amber-400 text-indigo-900 font-semibold rounded-lg shadow hover:bg-amber-500 transition">
              Post Notice
            </button>
          </div>
        </form>

        <div className="space-y-3">
          {notices.map((n) => (
            <div
              key={n.id}
              className={`p-4 rounded-2xl ${
                n.urgent
                  ? "bg-red-50 border-l-4 border-red-500"
                  : "bg-gradient-to-br from-indigo-100 to-white shadow"
              }`}
            >
              <div className="flex justify-between items-center">
                <h3 className="font-semibold text-indigo-800">{n.title}</h3>
                <div className="text-sm text-gray-500">{n.when}</div>
              </div>
              <p className="mt-2 text-gray-700">{n.message}</p>
            </div>
          ))}
          {notices.length === 0 && <div className="text-gray-400">No notices yet</div>}
        </div>
      </div>
    </div>
  );
}
