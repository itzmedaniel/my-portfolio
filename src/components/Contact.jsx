import React from "react";
import useScrollFadeIn from "../hooks/useScrollFadeIn";






const Contact = () => {
  const [ref, visible] = useScrollFadeIn();

  return (
    <section
      id="contact"
      ref={ref}
      className={`py-24 px-6 bg-gradient-to-b from-gray-200 to-gray-300 dark:from-[#0c0c0c] dark:to-[#050505] 
                  text-center transition-all duration-700 fade-in-up ${visible ? "visible" : ""}`}
    >
      <h2 className="text-4xl font-bold mb-8 bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
        Get In Touch
      </h2>

      <form className="max-w-lg mx-auto space-y-6">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 
                     text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-blue-500 outline-none transition"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 
                     text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-blue-500 outline-none transition"
        />
        <textarea
          placeholder="Your Message"
          rows="5"
          className="w-full px-4 py-3 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 
                     text-gray-800 dark:text-gray-200 focus:ring-2 focus:ring-blue-500 outline-none transition"
        ></textarea>

        <button
          className="relative inline-block mt-6 px-8 py-3 font-semibold text-white rounded-lg overflow-hidden 
                     bg-gradient-to-r from-blue-500 to-indigo-500 dark:from-blue-700 dark:to-indigo-800 
                     shadow-lg hover:shadow-blue-500/30 transition-all duration-300 hover:scale-105"
        >
          Send Message
        </button>
      </form>
    </section>
  );
};

export default Contact;
