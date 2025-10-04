import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Help from "./pages/Help";
import Dashboard from "./pages/Dashboard";
import Layout from "./pages/Layout";
import ProtectedRoute from "./pages/ProtectedRoute";

// Features
import RoomAllocation from "./pages/features/RoomAllocation";
import MessManagement from "./pages/features/MessManagement";
import Attendance from "./pages/features/Attendance";
import VotingPolls from "./pages/features/VotingPolls";
import Events from "./pages/features/Events";
import Complaints from "./pages/features/Complaints";
import NoticeBoard from "./pages/features/NoticeBoard";
import LostFound from "./pages/features/LostFound";
import LeaveApplication from "./pages/features/LeaveApplication";
import Chatbot from "./pages/features/Chatbot";
import EmergencyAlert from "./pages/features/EmergencyAlert";
import StudyGroups from "./pages/features/StudyGroups"; // ✅ New feature

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/help" element={<Help />} />

        {/* Authenticated area with shared layout */}
        <Route element={<ProtectedRoute />}> {/* any logged-in role */}
          <Route element={<Layout />}>
            <Route path="/dashboard" element={<Dashboard />} />

            {/* Features */}
            <Route path="/features/room-allocation" element={<RoomAllocation />} />
            <Route path="/features/mess-management" element={<MessManagement />} />
            <Route path="/features/attendance" element={<Attendance />} />
            <Route path="/features/voting-polls" element={<VotingPolls />} />
            <Route path="/features/events" element={<Events />} />
            <Route path="/features/complaints" element={<Complaints />} />
            <Route path="/features/notice-board" element={<NoticeBoard />} />
            <Route path="/features/lost-found" element={<LostFound />} />
            <Route path="/features/leave-application" element={<LeaveApplication />} />
            <Route path="/features/chatbot" element={<Chatbot />} />
            <Route path="/features/study-groups" element={<StudyGroups />} />

            {/* Rector/Worker only */}
            <Route element={<ProtectedRoute allowRoles={["rector", "worker"]} />}>
              <Route path="/features/emergency-alert" element={<EmergencyAlert />} />
            </Route>
          </Route>
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
