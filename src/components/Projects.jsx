import React from "react";

const projects = [
  {
    title: "AI Data Dashboard",
    description:
      "An interactive analytics platform that visualizes complex datasets in real-time with dynamic filters and predictive models.",
    image:
      "https://images.unsplash.com/photo-1593642532973-d31b6557fa68?auto=format&fit=crop&w=800&q=60",
    link: "#",
  },
  {
    title: "Portfolio Platform",
    description:
      "A minimal yet powerful portfolio site with animations, dark mode, and custom UI built for creative professionals.",
    image:
      "https://images.unsplash.com/photo-1506765515384-028b60a970df?auto=format&fit=crop&w=800&q=60",
    link: "#",
  },
  {
    title: "Cyber Defense UI",
    description:
      "A futuristic network security dashboard showcasing real-time system monitoring, threat visualization, and defense status.",
    image:
      "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=800&q=60",
    link: "#",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="py-24 px-6 bg-gradient-to-b from-gray-100 to-gray-200 dark:from-[#121212] dark:to-[#0c0c0c] transition-all duration-700"
    >
      <h2 className="text-5xl font-bold text-center mb-12 px-4 py-6 bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
        My Projects
      </h2>

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {projects.map((project, index) => (
          <div
            key={index}
            className="relative group bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden transform transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="p-6">
              <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-100">
                {project.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mt-2">
                {project.description}
              </p>

              {/* ✨ Aura Button */}
              <div className="relative inline-block mt-6 group/button">
                {/* Light Mode Aura */}
                <div className="absolute -inset-2 rounded-lg blur-3xl opacity-0 group-hover/button:opacity-100
                                transition-opacity duration-500
                                bg-[linear-gradient(270deg,#a1c4fd,#c2e9fb,#fddde6,#fef3c7,#96e6a1)]
                                bg-[length:400%_400%] animate-[gradientShift_6s_linear_infinite] dark:hidden">
                </div>

                {/* Dark Mode Aura */}
                <div className="absolute -inset-2 rounded-lg blur-3xl opacity-0 group-hover/button:opacity-100
                                transition-opacity duration-500
                                bg-[linear-gradient(270deg,#1e1e2f,#2c2c3e,#3b3b55,#222222)]
                                bg-[length:400%_400%] animate-[gradientShift_6s_linear_infinite] hidden dark:block">
                </div>

                {/* Actual Button */}
                <a
                  href={project.link}
                  className="relative inline-block px-6 py-3 font-semibold text-white rounded-lg
                             bg-gradient-to-r from-blue-400 via-blue-500 to-blue-500
                             dark:from-blue-700 dark:via-blue-800 dark:to-blue-900
                             transform transition-all duration-300 hover:-translate-y-1 hover:scale-105 shadow-lg"
                >
                  <span className="relative z-10">See Project</span>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
