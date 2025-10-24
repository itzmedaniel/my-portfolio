import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope, FaTwitter } from "react-icons/fa";

const Footer = () => {
  const socialLinks = [
    { icon: <FaGithub />, href: "https://github.com/yourusername" },
    { icon: <FaEnvelope />, href: "mailto:youremail@gmail.com" },
    { icon: <FaLinkedin />, href: "https://linkedin.com/in/yourusername" },
    { icon: <FaTwitter />, href: "https://twitter.com/yourusername" },
  ];

  return (
    <footer className="bg-gray-50 dark:bg-gray-900 py-12 transition-colors duration-500">
      <div className="max-w-6xl mx-auto flex flex-col items-center space-y-6">
        {/* Social Icons */}
        <div className="flex space-x-5">
          {socialLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="relative group w-12 h-12 flex items-center justify-center rounded-full cursor-pointer"
            >
              {/* Theme-aware hover aura */}
              <span className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-70
                               transition-opacity duration-500
                               bg-gradient-to-tr from-blue-400 via-purple-400 to-pink-400
                               dark:from-blue-700 dark:via-gray-600 dark:to-gray-500 blur-lg"></span>

              {/* Icon */}
              <span className="relative text-gray-800 dark:text-white text-xl transition-transform duration-300
                               group-hover:-translate-y-1 group-hover:scale-110">
                {link.icon}
              </span>
            </a>
          ))}
        </div>

        {/* Copyright */}
        <p className="text-gray-600 dark:text-gray-400 text-sm opacity-80">
          © {new Date().getFullYear()} Daniel. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
