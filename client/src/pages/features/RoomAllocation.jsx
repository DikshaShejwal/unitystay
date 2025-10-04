import React, { useEffect, useState } from "react";

const sampleRooms = [
  { id: "A-101", capacity: 3, occupants: [{name:"Asha", year:"2nd"}, {name:"Ravi", year:"1st"}] },
  { id: "A-102", capacity: 2, occupants: [{name:"Maya", year:"3rd"}] },
  { id: "B-201", capacity: 4, occupants: [] },
];

export default function RoomAllocation() {
  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("unity_rooms") || "null");
    if (saved) setRooms(saved);
    else { localStorage.setItem("unity_rooms", JSON.stringify(sampleRooms)); setRooms(sampleRooms); }
  }, []);

  const assign = (roomId) => {
    const name = prompt("Student name to assign:");
    const year = prompt("Education year (e.g., 1st/2nd/3rd):");
    if (!name) return;
    setRooms(prev => {
      const next = prev.map(r => {
        if (r.id === roomId && r.occupants.length < r.capacity) {
          return {...r, occupants: [...r.occupants, {name, year}]};
        }
        return r;
      });
      localStorage.setItem("unity_rooms", JSON.stringify(next));
      return next;
    });
  };

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-indigo-50 via-white to-indigo-100">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-indigo-700 mb-6 drop-shadow">🏠 Room Allocation & Availability</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {rooms.map(r => (
            <div key={r.id} className="p-4 bg-gradient-to-br from-indigo-100 to-white rounded-2xl shadow hover:shadow-lg transition">
              <div className="flex justify-between items-center">
                <h3 className="font-semibold text-indigo-800">{r.id}</h3>
                <span className="text-sm text-gray-500">{r.occupants.length}/{r.capacity}</span>
              </div>
              <div className="mt-3 text-sm text-gray-700">
                <strong>Occupants</strong>
                <ul className="mt-2">
                  {r.occupants.length ? r.occupants.map((o, i)=>(
                    <li key={i}>{o.name} — {o.year}</li>
                  )) : <li className="text-gray-400">Vacant</li>}
                </ul>
              </div>
              <div className="mt-4 flex gap-2">
                <button
                  disabled={r.occupants.length>=r.capacity}
                  onClick={()=>assign(r.id)}
                  className="px-3 py-2 bg-amber-400 text-indigo-900 rounded-lg shadow hover:bg-amber-500 transition text-sm"
                >
                  Assign
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
