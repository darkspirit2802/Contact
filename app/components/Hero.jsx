"use client";

import React, { useState } from "react";
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";

const Hero = () => {
  const [showBooked, setShowBooked] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowBooked(true);
  };

  return (
    <section className="bg-gradient-to-b from-blue-100 to-blue-300 py-12">
      <div className="max-w-5xl mx-auto bg-white bg-opacity-40 rounded-lg border border-blue-300 p-8 flex flex-col md:flex-row gap-8">
        <div className="flex-1">
          <h6 className="font-semibold mb-2">Contact us</h6>
          <h1 className="text-4xl font-bold text-blue-700 mb-4">
            Let’s Secure Your Business
          </h1>
          <p className="mb-6 text-gray-700">
            Have questions about our services or need a custom security
            solution? Fill out the form and our team will get back to you within
            24 hours.
          </p>
          <div className="space-y-3 mb-8">
            <div className="flex items-center gap-2 text-gray-800">
              <FaEnvelope className="text-blue-600" />
              <span>email@example.com</span>
            </div>
            <div className="flex items-center gap-2 text-gray-800">
              <FaPhone className="text-blue-600" />
              <span>+1 (555) 000-0000</span>
            </div>
            <div className="flex items-center gap-2 text-gray-800">
              <FaMapMarkerAlt className="text-blue-600" />
              <span>123 Sample St, Sydney NSW 2000 AU</span>
            </div>
          </div>

          <div className="flex justify-center mt-8">
            <div className="w-48 h-48 rounded-full bg-gradient-to-br from-blue-400 to-blue-700 flex items-center justify-center shadow-lg">
              <svg width="80" height="80" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 2l7 4v6c0 5.25-3.75 10-7 10s-7-4.75-7-10V6l7-4z"
                  stroke="#fff"
                  strokeWidth="2"
                  strokeLinejoin="round"
                  fill="#3498db"
                  opacity="0.8"
                />
                <path
                  d="M9 12l2 2 4-4"
                  stroke="#fff"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>

        <form className="flex-1 grid grid-cols-2 gap-4" onSubmit={handleSubmit}>
          <div>
            <label className="block font-medium mb-1">First name</label>
            <input
              type="text"
              className="w-full border border-gray-400 rounded px-2 py-1"
            />
          </div>
          <div>
            <label className="block font-medium mb-1">Last name</label>
            <input
              type="text"
              className="w-full border border-gray-400 rounded px-2 py-1"
            />
          </div>
          <div>
            <label className="block font-medium mb-1">Email</label>
            <input
              type="email"
              className="w-full border border-gray-400 rounded px-2 py-1"
            />
          </div>
          <div>
            <label className="block font-medium mb-1">Phone number</label>
            <input
              type="tel"
              className="w-full border border-gray-400 rounded px-2 py-1"
            />
          </div>
          <div className="col-span-2">
            <label className="block font-medium mb-1">Service Type?</label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              <label className="flex items-center gap-2 font-semibold">
                <input type="radio" name="service" />
                Web Application Security Audits
              </label>
              <label className="flex items-center gap-2 font-semibold">
                <input type="radio" name="service" />
                PCI DSS Gap Assessments
              </label>
              <label className="flex items-center gap-2 font-semibold">
                <input type="radio" name="service" />
                Cloud Security Assessments
              </label>
              <label className="flex items-center gap-2 font-semibold">
                <input type="radio" name="service" />
                Security Awareness Training
              </label>
            </div>
          </div>
          <div className="col-span-2">
            <label className="block font-medium mb-1">Message</label>
            <textarea
              className="w-full border border-gray-400 rounded px-2 py-1"
              rows={4}
              placeholder="Type your message..."
            />
          </div>
          <div className="col-span-2 flex items-center gap-2">
            <input type="checkbox" />
            <span>
              I accept the{" "}
              <a href="#" className="text-blue-700 underline">
                Terms
              </a>
            </span>
          </div>
          <div className="col-span-2 flex justify-end">
            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-2 rounded shadow hover:bg-blue-700 transition"
            >
              Book your call
            </button>
          </div>
        </form>
      </div>
      {showBooked && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <h2 className="text-2xl font-bold mb-4 text-blue-700">
              Thank you!
            </h2>
            <p>
              Your call has been booked. We’ll get back to you within 24 hours.
            </p>
            <button
              className="mt-6 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              onClick={() => setShowBooked(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Hero;
