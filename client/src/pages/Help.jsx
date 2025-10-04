import React from "react";

export default function Help() {
  return (
    <div className="hero">
      <div className="feature-card max-w-3xl mx-auto p-8">
        <h1 className="section-title">Help & FAQ</h1>
        <ul className="list-disc list-inside text-gray-700 space-y-2 mt-4 text-lg">
          <li>How to login? → Use your registered email and password.</li>
          <li>How to submit a complaint? → Go to the Complaints section after login.</li>
          <li>Who can access hostel info? → Only authorized students and staff.</li>
          <li>Need more help? → Contact us via the Contact page.</li>
        </ul>
      </div>
    </div>
  );
}
