import React from "react";

function Home() {
  return (
    <div className="font-sans text-gray-900 bg-gradient-to-br from-indigo-50 via-white to-indigo-100">
      
      {/* Navbar */}
      <nav className="bg-indigo-700 text-white p-4 shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold tracking-wide">UnityStay</h1>
          <ul className="hidden md:flex space-x-6 font-medium">
            <li><a href="#home" className="hover:text-yellow-300">Home</a></li>
            <li><a href="#about" className="hover:text-yellow-300">About Us</a></li>
            <li><a href="#explore" className="hover:text-yellow-300">Explore</a></li>
            <li><a href="#help" className="hover:text-yellow-300">Help</a></li>
            <li><a href="#contact" className="hover:text-yellow-300">Contact</a></li>
          </ul>
          <div className="hidden md:flex space-x-4">
            <a href="/login" className="px-4 py-2 bg-yellow-400 text-indigo-900 font-semibold rounded-lg shadow hover:bg-yellow-500 transition">
              Login
            </a>
            <a href="/signup" className="px-4 py-2 bg-white text-indigo-600 font-semibold rounded-lg shadow hover:bg-gray-100 transition">
              Signup
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="h-screen flex flex-col justify-center items-center text-center bg-gradient-to-r from-indigo-600 to-purple-700 text-white px-6"
      >
        <h2 className="text-5xl md:text-6xl font-extrabold mb-4">
          UnityStay 🏠
        </h2>
        <p className="text-lg md:text-2xl max-w-3xl mb-8">
          Emphasizing togetherness in hostel living – manage rooms, food, complaints, communities, and student life in one place.
        </p>
        <div className="space-x-4">
          <a href="#explore" className="px-6 py-3 bg-yellow-400 text-indigo-900 font-bold rounded-lg shadow hover:bg-yellow-500 transition">
            Explore Features
          </a>
          <a href="/signup" className="px-6 py-3 bg-white text-indigo-700 font-bold rounded-lg shadow hover:bg-gray-100 transition">
            Get Started
          </a>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 flex justify-center">
        <div className="feature-card max-w-4xl text-center">
          <h3 className="section-title">About Us</h3>
          <p className="text-gray-700 text-lg leading-relaxed">
            UnityStay is a modern hostel management system built for students and admins. From room allocation, mess menus, 
            and anonymous complaints to event calendars, community voting, and AI assistance — everything you need for 
            smooth hostel living is right here.
          </p>
        </div>
      </section>

      {/* Explore Features */}
      <section id="explore" className="py-20 px-6 flex justify-center">
        <div className="grid md:grid-cols-3 gap-8 max-w-7xl">
          {[
            { title: "Room Allocation", desc: "See vacant rooms, apply, and let wardens assign easily.", color: "from-indigo-500 to-purple-500" },
            { title: "Mess/Food Management", desc: "Weekly menus, feedback ratings, and festival meal voting.", color: "from-amber-400 to-amber-600" },
            { title: "Attendance & Gate Pass", desc: "QR-based attendance, gate pass requests for outings.", color: "from-green-400 to-teal-500" },
            { title: "Voting & Polls", desc: "Vote on events, culture, and hostel facilities.", color: "from-pink-400 to-pink-600" },
            { title: "Event Calendar", desc: "Stay updated with cultural, sports, and study sessions.", color: "from-indigo-400 to-indigo-600" },
            { title: "Discussion Forums", desc: "Dedicated spaces for study groups and cultural updates.", color: "from-emerald-400 to-emerald-600" },
          ].map((f, i) => (
            <div key={i} className={`feature-card p-6 text-center bg-gradient-to-br ${f.color} text-white shadow-lg hover:shadow-2xl transition`}>
              <h4 className="text-xl font-semibold mb-2">{f.title}</h4>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Complaint & Feedback */}
      <section className="py-20 px-6 flex justify-center">
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl">
          <div className="feature-card p-6 text-center bg-gradient-to-br from-gray-100 to-gray-200 shadow hover:shadow-xl transition">
            <h4 className="font-bold text-lg mb-2 text-indigo-600">Anonymous Complaints</h4>
            <p>Report issues (cleaning, mess, infrastructure, etc.) while staying anonymous.</p>
          </div>
          <div className="feature-card p-6 text-center bg-gradient-to-br from-gray-100 to-gray-200 shadow hover:shadow-xl transition">
            <h4 className="font-bold text-lg mb-2 text-indigo-600">Suggestions & Feedback</h4>
            <p>Share improvement ideas and vote for the best suggestions.</p>
          </div>
        </div>
      </section>

      {/* Advanced Features */}
      <section className="py-20 px-6 flex justify-center">
        <div className="grid md:grid-cols-3 gap-8 max-w-7xl">
          {[
            { title: "AI Chatbot", desc: "Voice assistant for FAQs, mess timings, and complaint status.", color: "from-indigo-400 to-purple-500" },
            { title: "Transparency Dashboard", desc: "See voting results and hostel decisions clearly.", color: "from-amber-400 to-yellow-500" },
            { title: "Sustainability Tracker", desc: "Track electricity & water usage to save resources.", color: "from-green-400 to-teal-500" },
            { title: "Emergency Alerts", desc: "Fire drill, medical alerts, and emergency notifications.", color: "from-pink-400 to-pink-600" },
            { title: "Lost & Found", desc: "Report or find lost belongings in the hostel.", color: "from-indigo-400 to-indigo-600" },
            { title: "Leave Application", desc: "Apply for leave and notify wardens/parents instantly.", color: "from-emerald-400 to-emerald-600" },
          ].map((f, i) => (
            <div key={i} className={`feature-card p-6 text-center bg-gradient-to-br ${f.color} text-white shadow-lg hover:shadow-2xl transition`}>
              <h4 className="text-xl font-semibold mb-2">{f.title}</h4>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Help Section */}
      <section id="help" className="py-20 px-6 flex justify-center">
        <div className="feature-card max-w-3xl text-center">
          <h3 className="section-title">Need Help?</h3>
          <p className="text-gray-700 text-lg mt-4">
            Our support team and AI assistant are here to help you with room issues, mess complaints, and general queries anytime.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 flex justify-center">
        <div className="feature-card max-w-3xl text-center bg-gradient-to-br from-indigo-500 to-purple-600 text-white">
          <h3 className="section-title">Contact Us</h3>
          <p className="mb-4">📧 support@unitystay.com | 📞 +91 98765 43210</p>
          <form className="space-y-4">
            <input type="text" placeholder="Your Name" className="w-full p-3 rounded-lg text-gray-900" />
            <input type="email" placeholder="Your Email" className="w-full p-3 rounded-lg text-gray-900" />
            <textarea placeholder="Your Message" className="w-full p-3 rounded-lg text-gray-900"></textarea>
            <button className="px-6 py-3 bg-amber-400 text-gray-900 font-bold rounded-lg shadow hover:bg-amber-500 transition">
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 text-center py-6">
        <p>© {new Date().getFullYear()} UnityStay. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default Home;
