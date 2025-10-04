import React, { useEffect, useState } from "react";

const defaultState = {
  committee: ["Priya (Lead)", "Arun", "Sneha"],
  menu: [
    { day: "Mon", items: ["Rice", "Dal", "Sabzi"] },
    { day: "Tue", items: ["Roti", "Paneer", "Salad"] },
    { day: "Wed", items: ["Pulav", "Raita", "Veg"] },
  ],
  poll: { question: "Special meal on Friday?", options: { PavBhaaji: 0, Biryani: 0, Pizza: 0 } },
  feedbacks: [],
};

export default function MessManagement() {
  const [state, setState] = useState(defaultState);
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("unity_mess") || "null");
    if (saved) setState(saved);
    else localStorage.setItem("unity_mess", JSON.stringify(defaultState));
  }, []);

  const vote = (opt) => {
    const next = {
      ...state,
      poll: {
        ...state.poll,
        options: { ...state.poll.options, [opt]: state.poll.options[opt] + 1 },
      },
    };
    setState(next);
    localStorage.setItem("unity_mess", JSON.stringify(next));
  };

  const sendFeedback = (e) => {
    e.preventDefault();
    const form = e.target;
    const rating = form.rating.value;
    const msg = form.msg.value;
    const next = {
      ...state,
      feedbacks: [{ rating, msg, when: new Date().toLocaleString() }, ...state.feedbacks],
    };
    setState(next);
    localStorage.setItem("unity_mess", JSON.stringify(next));
    form.reset();
    alert("Thanks for feedback!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-indigo-100 p-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-indigo-700 mb-4 drop-shadow">
          🍽️ Mess / Food Management
        </h2>

        <div className="bg-gradient-to-br from-indigo-200 to-purple-200 p-6 rounded-2xl shadow mb-6">
          <h3 className="font-semibold text-indigo-900">Committee Members</h3>
          <ul className="mt-2">
            {state.committee.map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>
        </div>

        <div className="bg-gradient-to-br from-indigo-200 to-purple-200 p-6 rounded-2xl shadow mb-6">
          <h3 className="font-semibold text-indigo-900">Weekly Menu</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-3">
            {state.menu.map((m) => (
              <div key={m.day} className="p-3 bg-white/50 rounded shadow">
                <strong>{m.day}</strong>
                <ul className="mt-2 text-sm">{m.items.map((it, i) => <li key={i}>{it}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-indigo-200 to-purple-200 p-6 rounded-2xl shadow mb-6">
          <h3 className="font-semibold text-indigo-900">Poll: {state.poll.question}</h3>
          <div className="mt-3 flex gap-3">
            {Object.entries(state.poll.options).map(([opt, val]) => (
              <button
                key={opt}
                onClick={() => vote(opt)}
                className="px-3 py-2 bg-yellow-400 text-indigo-900 font-semibold rounded-lg shadow hover:bg-yellow-500 transition"
              >
                {opt} ({val})
              </button>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-indigo-200 to-purple-200 p-6 rounded-2xl shadow">
          <h3 className="font-semibold text-indigo-900">Give Feedback (rating + text)</h3>
          <form onSubmit={sendFeedback} className="mt-3 space-y-3">
            <select name="rating" className="p-2 rounded w-full" required>
              <option value="">Rating</option>
              <option value="5">5 — Excellent</option>
              <option value="4">4 — Good</option>
              <option value="3">3 — Average</option>
              <option value="2">2 — Poor</option>
              <option value="1">1 — Bad</option>
            </select>
            <textarea
              name="msg"
              className="w-full p-2 rounded"
              placeholder="Your feedback"
              required
            ></textarea>
            <button className="px-4 py-2 bg-amber-400 text-indigo-900 font-semibold rounded-lg shadow hover:bg-amber-500 transition">
              Submit
            </button>
          </form>

          {state.feedbacks.length > 0 && (
            <div className="mt-4">
              <h4 className="font-semibold text-indigo-900">Recent feedback</h4>
              <ul className="mt-2 text-sm">
                {state.feedbacks.map((f, i) => (
                  <li key={i} className="border-b py-2 text-gray-700">
                    {f.rating} ⭐ — {f.msg} <div className="text-xs text-gray-500">{f.when}</div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
