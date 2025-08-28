import React from "react";

const Testimonial = () => (
  <section className="py-16 flex flex-col items-center justify-center">
    <div className="flex flex-col items-center mb-8">
      <svg width="48" height="24" viewBox="0 0 48 24" fill="none">
        <text
          x="0"
          y="18"
          fontFamily="Arial, Helvetica, sans-serif"
          fontWeight="bold"
          fontSize="24"
          fill="#222"
        >
          W
        </text>
        <text
          x="22"
          y="18"
          fontFamily="Arial, Helvetica, sans-serif"
          fontWeight="bold"
          fontSize="24"
          fill="#222"
        >
          Webflow
        </text>
      </svg>
    </div>

    <blockquote className="text-center text-xl font-semibold text-gray-900 max-w-2xl mx-auto mb-8">
      "Security Council transformed our cybersecurity posture, providing
      invaluable insights and support that exceeded our expectations."
    </blockquote>

    <div className="flex flex-col items-center mb-6">
      <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center mb-2">
        <svg width="32" height="32" fill="none" viewBox="0 0 24 24">
          <rect width="24" height="24" rx="12" fill="#ccc" />
          <path
            d="M12 12a4 4 0 100-8 4 4 0 000 8zm0 2c-4 0-6 2-6 4v2h12v-2c0-2-2-4-6-4z"
            fill="#fff"
          />
        </svg>
      </div>
      <div className="font-bold text-gray-900">John Doe</div>
      <div className="text-gray-500 text-sm">CISO, TechCorp</div>
    </div>

    <div className="flex items-center gap-2 mb-4">
      <span className="w-3 h-3 rounded-full bg-black"></span>
      <span className="w-3 h-3 rounded-full bg-gray-300"></span>
      <span className="w-3 h-3 rounded-full bg-gray-300"></span>
    </div>

    <button className="absolute right-12 top-1/2 transform -translate-y-1/2 border border-gray-800 rounded-full w-10 h-10 flex items-center justify-center hover:bg-gray-100 transition">
      <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
        <path
          d="M9 6l6 6-6 6"
          stroke="#222"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  </section>
);

export default Testimonial;
