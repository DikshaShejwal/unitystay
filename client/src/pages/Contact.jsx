import React from "react";

export default function Contact() {
  return (
    <div className="min-h-screen p-10 bg-gray-100">
      <h1 className="text-4xl font-bold mb-6">Contact Us</h1>
      <form className="max-w-md mx-auto flex flex-col gap-4">
        <input type="text" placeholder="Name" className="p-3 rounded border" />
        <input type="email" placeholder="Email" className="p-3 rounded border" />
        <textarea placeholder="Message" className="p-3 rounded border"></textarea>
        <button className="px-6 py-3 bg-blue-500 text-white rounded hover:bg-blue-600">Send Message</button>
      </form>
    </div>
  );
}
