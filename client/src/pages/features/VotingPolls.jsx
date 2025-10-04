import React, { useEffect, useState } from "react";

const defaultPolls = [
  { id: "p1", title: "Festival Food", options: { "Biryani": 2, "Pizza": 1, "PavBhaji": 0 } },
  { id: "p2", title: "Guest Speaker?", options: { "Yes": 1, "No": 0 } },
];

export default function VotingPolls() {
  const [polls, setPolls] = useState([]);

  useEffect(()=> {
    const saved = JSON.parse(localStorage.getItem("unity_polls") || "null");
    if (saved) setPolls(saved);
    else { localStorage.setItem("unity_polls", JSON.stringify(defaultPolls)); setPolls(defaultPolls); }
  }, []);

  useEffect(() => {
    const id = setInterval(()=> {
      const s = JSON.parse(localStorage.getItem("unity_polls") || "[]");
      setPolls(s);
    }, 1000);
    return ()=>clearInterval(id);
  }, []);

  const vote = (pollId,opt) => {
    const next = polls.map(p => p.id===pollId ? {...p, options: {...p.options, [opt]: p.options[opt]+1}} : p);
    setPolls(next);
    localStorage.setItem("unity_polls", JSON.stringify(next));
  };

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-indigo-50 via-white to-indigo-100">
      <div className="max-w-5xl mx-auto space-y-6">
        <h2 className="text-3xl font-bold text-indigo-700 drop-shadow">Voting & Polls</h2>

        {polls.map(p => (
          <div key={p.id} className="bg-gradient-to-br from-indigo-100 to-white p-4 rounded-2xl shadow hover:shadow-lg transition">
            <h3 className="font-semibold text-indigo-600">{p.title}</h3>
            <div className="mt-3 flex gap-3 flex-wrap">
              {Object.entries(p.options).map(([opt, val]) => (
                <button
                  key={opt}
                  onClick={()=>vote(p.id,opt)}
                  className="px-3 py-2 bg-amber-400 text-indigo-900 rounded-lg shadow hover:bg-amber-500 transition"
                >
                  {opt} — {val}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
