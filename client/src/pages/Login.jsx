import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (res.ok) {
        alert(`Login successful! Welcome ${data.user?.name || ""}`);

        // ✅ Save user details
        localStorage.setItem("token", data.token);
        localStorage.setItem("role", data.role);
        localStorage.setItem("unity_current_user", JSON.stringify(data.user));

        // ✅ Everyone goes to same dashboard
        navigate("/dashboard");
      } else {
        alert(data.message || "Login failed");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="hero">
      <form
        onSubmit={handleLogin}
        className="feature-card w-full max-w-sm flex flex-col gap-4"
      >
        <h1 className="text-3xl font-bold text-center mb-4 text-blue-500">
          Login
        </h1>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="p-3 rounded border text-black"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="p-3 rounded border text-black"
          required
        />
        <button className="px-4 py-2 bg-amber-400 text-gray-900 font-semibold rounded hover:bg-amber-500">
          Login
        </button>
      </form>
    </div>
  );
}
