import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
// Background component is temporarily disabled to isolate startup issues
// import Background from "./components/Background";




function MainApp() {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "dark");
  const [showBg, setShowBg] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
    // Mount background only on client after hydration to avoid any resolver/runtime ordering issues
    setShowBg(true);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <div
      className={`min-h-screen transition-all duration-700 ${
        theme === "dark"
          ? "bg-gradient-to-b from-black via-gray-900 to-gray-950 text-white"
          : "bg-gradient-to-b from-gray-50 via-white to-gray-100 text-gray-900"
      }`}
    >
      {/* Background temporarily disabled while debugging blank-screen issues */}
      {/* {showBg && <Background />} */}
      <Navbar toggleTheme={toggleTheme} theme={theme} />
      <Hero />
      <Projects />
      <Contact />
      <Footer />
      <ScrollToTop />
    </div>
  );
}

export default MainApp;
