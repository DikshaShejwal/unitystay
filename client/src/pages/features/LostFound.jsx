import React, { useEffect, useState } from "react";

export default function LostFound() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    setItems(JSON.parse(localStorage.getItem("unity_lostfound") || "[]"));
  }, []);

  const add = (e) => {
    e.preventDefault();
    const form = e.target;
    const title = form.title.value;
    const file = form.photo.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const entry = { id: Date.now(), title, img: reader.result, when: new Date().toLocaleString() };
        const next = [entry, ...items];
        setItems(next);
        localStorage.setItem("unity_lostfound", JSON.stringify(next));
        form.reset();
        alert("Posted");
      };
      reader.readAsDataURL(file);
    } else {
      alert("Please add a photo");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-indigo-900 to-purple-900 text-white p-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-amber-300 mb-4 drop-shadow">
          🔍 Lost & Found
        </h2>

        <form onSubmit={add} className="bg-gradient-to-r from-indigo-800 to-purple-700 p-4 rounded-2xl shadow-lg mb-6 space-y-2">
          <input
            name="title"
            required
            placeholder="Item name / description"
            className="w-full p-2 rounded text-black"
          />
          <input name="photo" type="file" accept="image/*" className="mb-2" />
          <button className="px-4 py-2 bg-amber-400 text-black font-semibold rounded-lg shadow hover:bg-amber-300 transition">
            Post
          </button>
        </form>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {items.map((it) => (
            <div key={it.id} className="bg-gradient-to-r from-indigo-800 to-purple-700 p-3 rounded-2xl shadow-lg">
              <img
                src={it.img}
                alt={it.title}
                className="h-40 w-full object-cover rounded mb-2"
              />
              <div className="font-semibold text-amber-300">{it.title}</div>
              <div className="text-xs text-gray-300">{it.when}</div>
            </div>
          ))}
          {items.length === 0 && <div className="text-gray-400">No posts yet</div>}
        </div>
      </div>
    </div>
  );
}
