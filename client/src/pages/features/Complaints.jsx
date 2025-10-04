import React, { useEffect, useState } from "react";

export default function Complaints() {
  const [complaints, setComplaints] = useState([]);
  const user = JSON.parse(localStorage.getItem("unity_current_user") || "null");
  const role = user?.role || localStorage.getItem("role") || "student";

  useEffect(() => {
    setComplaints(JSON.parse(localStorage.getItem("unity_complaints") || "[]"));
  }, []);

  const submit = (e) => {
    e.preventDefault();
    const form = e.target;
    const cat = form.category.value;
    const msg = form.msg.value;
    const anonymous = form.anonymous.checked;
    const entry = { id: Date.now(), cat, msg, anonymous, status: "Submitted", comments: [] };
    const next = [entry, ...complaints];
    setComplaints(next);
    localStorage.setItem("unity_complaints", JSON.stringify(next));
    form.reset();
    alert("Complaint submitted anonymously");
  };

  const updateStatus = (id, status) => {
    if (!['rector', 'worker'].includes(role)) return;
    const next = complaints.map(c => c.id === id ? { ...c, status } : c);
    setComplaints(next);
    localStorage.setItem("unity_complaints", JSON.stringify(next));
  };

  const addComment = (id, text) => {
    if (!text?.trim()) return;
    const comment = { id: Date.now(), by: role, text };
    const next = complaints.map(c => c.id === id ? { ...c, comments: [...(c.comments||[]), comment] } : c);
    setComplaints(next);
    localStorage.setItem("unity_complaints", JSON.stringify(next));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-indigo-900 to-purple-900 text-white p-6">
      <div className="max-w-4xl mx-auto">
        {/* Title */}
        <h2 className="text-3xl font-bold text-amber-400 drop-shadow mb-6 text-center">
          Anonymous Complaints
        </h2>

        {/* Complaint Form */}
        <form
          onSubmit={submit}
          className="bg-gradient-to-r from-indigo-800 to-purple-700 p-6 rounded-2xl shadow-lg mb-8"
        >
          <select
            name="category"
            className="w-full p-3 rounded-xl mb-3 text-gray-900"
          >
            <option>Cleaning</option>
            <option>Mess</option>
            <option>Warden behavior</option>
            <option>Infrastructure</option>
          </select>

          <textarea
            name="msg"
            required
            placeholder="Describe issue"
            className="w-full p-3 rounded-xl mb-3 text-gray-900"
          />

          <label className="flex items-center gap-2 text-sm text-gray-200">
            <input type="checkbox" name="anonymous" defaultChecked />
            Submit anonymously
          </label>

          <div className="mt-4 text-center">
            <button className="px-6 py-2 bg-amber-400 text-black font-semibold rounded-xl shadow hover:bg-amber-300 transition">
              Submit Complaint
            </button>
          </div>
        </form>

        {/* Complaint List */}
        <div>
          <h3 className="text-xl font-semibold mb-4 text-amber-300">
            Recent Complaints {['rector','worker'].includes(role) ? '(manage)' : ''}
          </h3>

          <ul className="space-y-3">
            {complaints.map((c) => (
              <li
                key={c.id}
                className="bg-gradient-to-r from-indigo-700 to-purple-600 p-4 rounded-xl shadow"
              >
                <div className="text-sm text-gray-300">
                  {c.cat} • {c.status}
                </div>
                <div className="mt-1 font-medium">{c.msg}</div>
                {['rector','worker'].includes(role) && (
                  <div className="mt-3 flex items-center gap-2">
                    <select
                      className="text-black rounded px-2 py-1"
                      value={c.status}
                      onChange={(e)=>updateStatus(c.id, e.target.value)}
                    >
                      <option>Submitted</option>
                      <option>In Review</option>
                      <option>Resolved</option>
                      <option>Rejected</option>
                    </select>
                  </div>
                )}

                <div className="mt-3">
                  <div className="text-sm text-gray-200 mb-1">Discussion</div>
                  <ul className="space-y-1 text-sm">
                    {(c.comments||[]).map(cm => (
                      <li key={cm.id} className="opacity-90">[{cm.by}] {cm.text}</li>
                    ))}
                    {(c.comments||[]).length===0 && <li className="text-gray-300">No comments yet</li>}
                  </ul>
                  <div className="mt-2 flex gap-2">
                    <input className="flex-1 rounded px-2 py-1 text-black" placeholder="Add a comment"
                      onKeyDown={(e)=>{
                        if(e.key==='Enter') { addComment(c.id, e.currentTarget.value); e.currentTarget.value=''; }
                      }}
                    />
                    <button className="px-3 py-1 bg-amber-400 text-black rounded"
                      onClick={(e)=>{
                        const input = e.currentTarget.previousSibling;
                        addComment(c.id, input.value); input.value='';
                      }}
                    >Post</button>
                  </div>
                </div>
              </li>
            ))}

            {complaints.length === 0 && (
              <div className="text-gray-400">No complaints yet</div>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}
