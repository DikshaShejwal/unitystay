import React, { useState } from "react";

export default function StudyGroups() {
  const [groups] = useState([
    { id: 1, name: "DSA Prep", description: "Discuss Data Structures & Algorithms" },
    { id: 2, name: "React Devs", description: "Frontend coding help and projects" },
    { id: 3, name: "Aptitude Practice", description: "Maths & reasoning tricks" },
  ]);

  const [selectedGroup, setSelectedGroup] = useState(null);
  const [messages, setMessages] = useState({});
  const [newMessage, setNewMessage] = useState("");

  const joinGroup = (groupId) => {
    setSelectedGroup(groupId);
    if (!messages[groupId]) {
      setMessages((prev) => ({ ...prev, [groupId]: [] }));
    }
  };

  const sendMessage = () => {
    if (!newMessage.trim() || !selectedGroup) return;

    const msg = {
      id: Date.now(),
      text: newMessage,
      sender: "You",
      time: new Date().toLocaleTimeString(),
    };

    setMessages((prev) => ({
      ...prev,
      [selectedGroup]: [...(prev[selectedGroup] || []), msg],
    }));

    setNewMessage("");
  };

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-indigo-50 via-white to-indigo-100">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold text-indigo-700 mb-6 drop-shadow">Study Groups & Forums</h1>

        {!selectedGroup ? (
          <div className="grid md:grid-cols-3 gap-4">
            {groups.map((group) => (
              <div
                key={group.id}
                className="bg-gradient-to-br from-indigo-100 to-white p-4 rounded-2xl shadow hover:shadow-lg cursor-pointer transition"
                onClick={() => joinGroup(group.id)}
              >
                <h2 className="font-semibold text-lg text-indigo-600">{group.name}</h2>
                <p className="text-gray-600 text-sm">{group.description}</p>
                <button className="mt-2 px-3 py-1 bg-amber-400 text-indigo-900 rounded-lg shadow hover:bg-amber-500 transition">
                  Join
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-gradient-to-br from-indigo-100 to-white rounded-2xl shadow p-4 flex flex-col h-[70vh]">
            <button
              onClick={() => setSelectedGroup(null)}
              className="text-sm text-gray-500 mb-2 hover:underline"
            >
              ← Back to Groups
            </button>

            <div className="flex-1 overflow-y-auto border rounded p-3 bg-indigo-50">
              {messages[selectedGroup]?.length > 0 ? (
                messages[selectedGroup].map((msg) => (
                  <div key={msg.id} className="mb-2">
                    <span className="font-semibold text-indigo-600">{msg.sender}:</span>{" "}
                    <span>{msg.text}</span>
                    <span className="text-xs text-gray-500 ml-2">{msg.time}</span>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-center">No messages yet. Start the discussion!</p>
              )}
            </div>

            <div className="mt-3 flex gap-2">
              <input
                type="text"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 p-2 border rounded"
              />
              <button
                onClick={sendMessage}
                className="px-4 py-2 bg-amber-400 text-indigo-900 rounded-lg shadow hover:bg-amber-500 transition"
              >
                Send
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
