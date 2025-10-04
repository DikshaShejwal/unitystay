import React, { useEffect, useState } from "react";

export default function Events() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("unity_events") || "[]");
    setEvents(saved);
  }, []);

  const create = (e) => {
    e.preventDefault();
    const form = e.target;
    const title = form.title.value;
    const date = form.date.value;
    const desc = form.desc.value;
    const next = [{ title, date, desc, id: Date.now() }, ...events];
    setEvents(next);
    localStorage.setItem("unity_events", JSON.stringify(next));
    form.reset();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-indigo-900 to-purple-900 text-white p-6">
      <div className="max-w-4xl mx-auto">
        {/* Title */}
        <h2 className="text-3xl font-bold text-amber-300 drop-shadow">
          🎉 Events & Activity Calendar
        </h2>

        {/* Event Form */}
        <form
          onSubmit={create}
          className="mt-6 bg-gradient-to-r from-indigo-800 to-purple-700 p-6 rounded-2xl shadow-lg"
        >
          <input
            name="title"
            required
            placeholder="Event title"
            className="w-full p-2 rounded mb-3 text-black"
          />
          <input
            name="date"
            type="date"
            required
            className="w-full p-2 rounded mb-3 text-black"
          />
          <textarea
            name="desc"
            placeholder="Short description"
            className="w-full p-2 rounded mb-3 text-black"
          />
          <button className="px-5 py-2 bg-amber-400 text-black font-semibold rounded-lg shadow hover:bg-amber-300 transition">
            Create Event
          </button>
        </form>

        {/* Event List */}
        <div className="mt-6 space-y-4">
          {events.length === 0 && (
            <div className="text-gray-300">No events yet</div>
          )}
          {events.map((ev) => (
            <div
              key={ev.id}
              className="bg-gradient-to-r from-gray-800 to-gray-700 p-5 rounded-xl shadow"
            >
              <div className="flex justify-between items-center">
                <h3 className="font-semibold text-amber-300">{ev.title}</h3>
                <div className="text-sm text-gray-300">{ev.date}</div>
              </div>
              <p className="text-gray-200 mt-2">{ev.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
