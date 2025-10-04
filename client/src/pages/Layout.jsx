import React, { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";

function useUrgentNotice() {
  const [urgent, setUrgent] = useState(null);
  useEffect(() => {
    const check = () => {
      const n = JSON.parse(localStorage.getItem("unity_notice") || "null");
      if (n && n.urgent) setUrgent(n);
      else setUrgent(null);
    };
    check();
    const id = setInterval(check, 1500);
    return () => clearInterval(id);
  }, []);
  return urgent;
}

export default function Layout() {
  const urgent = useUrgentNotice();
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("unity_current_user") || "null");
  const role = user?.role || localStorage.getItem("role") || "student";

  const navItems = [
    { to: "/dashboard", label: "Dashboard", roles: ["student", "rector", "worker"] },
    { to: "/features/attendance", label: "Attendance", roles: ["student", "rector", "worker"] },
    { to: "/features/leave-application", label: "Leave", roles: ["student", "rector", "worker"] },
    { to: "/features/study-groups", label: "Forums", roles: ["student", "rector", "worker"] },
    { to: "/features/voting-polls", label: "Voting", roles: ["student", "rector", "worker"] },
    { to: "/features/events", label: "Events", roles: ["student", "rector", "worker"] },
    { to: "/features/mess-management", label: "Mess", roles: ["student", "rector", "worker"] },
    { to: "/features/complaints", label: "Complaints", roles: ["student", "rector"] },
    { to: "/features/notice-board", label: "Notices", roles: ["student", "rector", "worker"] },
    { to: "/features/lost-found", label: "Lost & Found", roles: ["student", "rector", "worker"] },
    { to: "/features/emergency-alert", label: "Emergency", roles: ["rector", "worker"] },
  ];

  const logout = () => {
    localStorage.removeItem("unity_current_user");
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen flex bg-gray-100">
      <aside className="w-64 bg-white shadow-lg hidden md:flex md:flex-col">
        <div className="px-4 py-5 border-b">
          <Link to="/" className="text-xl font-bold text-indigo-600">UnityStay</Link>
          <div className="text-sm text-gray-500">{user?.name || "User"} • {role}</div>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {navItems.filter(i => i.roles.includes(role)).map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `block px-3 py-2 rounded-lg ${isActive ? "bg-indigo-600 text-white" : "text-gray-700 hover:bg-gray-100"}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="p-4 border-t">
          <button onClick={logout} className="w-full px-3 py-2 bg-amber-400 text-indigo-900 font-semibold rounded-lg hover:bg-amber-500">
            Logout
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col">
        <header className="md:hidden sticky top-0 z-20 bg-white border-b p-3 flex items-center justify-between">
          <Link to="/" className="font-semibold text-indigo-600">UnityStay</Link>
          <button onClick={logout} className="px-3 py-1 bg-amber-400 rounded">Logout</button>
        </header>

        {urgent && (
          <div className="bg-red-100 border-b border-red-300 text-red-800 px-4 py-2 text-sm">
            <strong>URGENT:</strong> {urgent.title} — {urgent.message}
          </div>
        )}

        <main className="p-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
}


