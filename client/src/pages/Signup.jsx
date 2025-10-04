import React, { useState } from "react";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState("student"); // ✅ Default role

  const handleSignup = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password, role }), // ✅ include role
      });

      const data = await res.json();
      if (res.ok) {
        setMessage("✅ Signup successful!");
      } else {
        setMessage(data.error || "Signup failed");
      }
    } catch (err) {
      console.error(err);
      setMessage("❌ Server error, please try again");
    }
  };

  return (
    <div className="hero">
      <form 
        onSubmit={handleSignup} 
        className="feature-card w-full max-w-sm flex flex-col gap-4"
      >
        <h1 className="text-3xl font-bold text-center mb-4 text-blue-500">Signup</h1>

        <input 
          type="text"
          placeholder="Name"
          value={name}
          onChange={e => setName(e.target.value)}
          className="p-3 rounded border text-black"
          required
        />

        <input 
          type="email" 
          placeholder="Email" 
          value={email} 
          onChange={e => setEmail(e.target.value)} 
          className="p-3 rounded border text-black" 
          required
        />

        <input 
          type="password" 
          placeholder="Password" 
          value={password} 
          onChange={e => setPassword(e.target.value)} 
          className="p-3 rounded border text-black" 
          required
        />

        {/* ✅ Role selection */}
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="p-3 rounded border text-black"
        >
          <option value="student">Student</option>
          <option value="worker">Worker</option>
          <option value="rector">Rector</option>
        </select>

        <button className="px-4 py-2 bg-amber-400 text-gray-900 font-semibold rounded hover:bg-amber-500">
          Signup
        </button>

        {message && <p className="text-center text-sm text-gray-700">{message}</p>}
      </form>
    </div>
  );
}
