import React from "react";
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";

const Footer = () => (
  <footer className="bg-blue-900 text-white py-8">
    <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 px-4">
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <FaEnvelope className="text-blue-300" />
          <span>email@example.com</span>
        </div>
        <div className="flex items-center gap-2">
          <FaPhone className="text-blue-300" />
          <span>+1 (555) 000-0000</span>
        </div>
        <div className="flex items-center gap-2">
          <FaMapMarkerAlt className="text-blue-300" />
          <span>123 Sample St, Sydney NSW 2000 AU</span>
        </div>
      </div>

      <div className="text-sm text-blue-200 text-center md:text-right">
        &copy; {new Date().getFullYear()} Secure Business. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
