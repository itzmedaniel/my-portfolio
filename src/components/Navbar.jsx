import React from "react";

// Accept theme and toggleTheme from parent (App) to centralize theme management
const Navbar = ({ toggleTheme, theme }) => {

  return (
    <nav className="flex justify-between items-center px-8 py-4 backdrop-blur-lg bg-white/60 dark:bg-black/40 fixed w-full z-50">
      <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
        Daniel.dev
      </h1>
      <div className="space-x-6 hidden sm:flex">
        <a href="#hero" className="hover:text-blue-500 transition-colors">Home</a>
        <a href="#projects" className="hover:text-blue-500 transition-colors">Projects</a>
        <a href="#contact" className="hover:text-blue-500 transition-colors">Contact</a>
      </div>
      <button
        onClick={toggleTheme}
        className="px-3 py-2 rounded-lg bg-gradient-to-r from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-900 hover:scale-105 transition-transform"
      >
        {theme === "dark" ? "🌙" : "☀️"}
      </button>
    </nav>
  );
};

export default Navbar;
