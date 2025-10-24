import React, { useRef } from "react";
import useScrollFadeIn from "../hooks/useScrollFadeIn";


const Hero = () => {
  const [ref, visible] = useScrollFadeIn();
  const btnRef = useRef(null);

  const handlePointerMove = (e) => {
    const node = btnRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const dist = Math.hypot(dx, dy);
    const threshold = 220; // pixels
    const intensity = Math.max(0, 1 - dist / threshold);

    const auraOpacity = (intensity * 0.92).toFixed(3);
    const auraScale = (0.96 + intensity * 0.12).toFixed(3);
    const btnScale = (1 + intensity * 0.06).toFixed(3);
    const tx = (dx / threshold) * 8;
    const ty = (dy / threshold) * -8;

    node.style.setProperty("--aura-opacity", String(auraOpacity));
    node.style.setProperty("--aura-scale", String(auraScale));
    node.style.setProperty("--btn-scale", String(btnScale));
    node.style.setProperty("--btn-tilt-x", `${tx}px`);
    node.style.setProperty("--btn-tilt-y", `${ty}px`);
  };

  const handlePointerLeave = () => {
    const node = btnRef.current;
    if (!node) return;
    node.style.setProperty("--aura-opacity", "0");
    node.style.setProperty("--aura-scale", "0.96");
    node.style.setProperty("--btn-scale", "1");
    node.style.setProperty("--btn-tilt-x", `0px`);
    node.style.setProperty("--btn-tilt-y", `0px`);
  };

  return (
    <section
      id="hero"
      ref={ref}
      className={`flex flex-col justify-center items-center text-center h-screen 
                 bg-gradient-to-b from-gray-50 to-gray-100 
                 dark:from-[#0a0a0a] dark:to-[#121212] 
                 transition-all duration-700 fade-in-up ${visible ? "visible" : ""}`}
    >
      <h1 className="text-5xl sm:text-6xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">
        Hi, I'm Daniel 👋
      </h1>

      <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mb-8">
        I build modern, fast, and interactive web experiences that blend design
        and technology beautifully.
      </p>

{/* ✨ Aura Button */}
<div className="relative inline-block group">
  {/* Light Mode Glow */}
  <div
    className="absolute -inset-2 rounded-lg blur-xl opacity-0 transition-opacity duration-300
               bg-[linear-gradient(120deg,#a1c4fd,#c2e9fb,#fdfbfb)]
               group-hover:opacity-100 dark:hidden pointer-events-none"
    aria-hidden="true"
  ></div>

  {/* Dark Mode Glow */}
  <div
    className="absolute -inset-2 rounded-lg blur-xl opacity-0 transition-opacity duration-300
               bg-[linear-gradient(120deg,#6a11cb,#2575fc,#00c9ff)]
               group-hover:opacity-100 hidden dark:block pointer-events-none"
    aria-hidden="true"
  ></div>

  {/* Actual Button */}
  <a
    href="#projects"
    className="relative inline-block px-6 py-3 font-medium text-white rounded-lg shadow-md 
               bg-gradient-to-r from-blue-400 to-indigo-500 dark:from-purple-700 dark:to-blue-600
               transform transition-transform duration-300
               group-hover:-translate-y-2 group-hover:scale-105"
  >
    Explore My Work
  </a>
</div>




    </section>
  );
};

export default Hero;
