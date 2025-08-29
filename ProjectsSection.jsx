"use client";

import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard.jsx";

export default function ProjectsSection() {
  const projects = [
    {
      title: "Counter App",
      description: "Simple yet elegant counter application with modern design and smooth animations.",
      image: "/thumbnails-projects/counter%20.jpg",
      tech: ["React", "CSS3", "Animations"],
      githubUrl: "https://github.com/aliabdelazim7/Counter-App",
      liveUrl: "#",
    },
    {
      title: "Digital Clock",
      description: "Beautiful digital clock with multiple themes and real-time updates.",
      image: "/thumbnails-projects/clock.jpg",
      tech: ["JavaScript", "CSS3", "Themes"],
      githubUrl: "https://github.com/aliabdelazim7/Digital-Clock",
      liveUrl: "#",
    },
    {
      title: "Student Grades Calculator",
      description: "A handy calculator app for students to compute and manage grades efficiently.",
      image: "/thumbnails-projects/grade%20calc.jpg",
      tech: ["JavaScript", "HTML", "CSS"],
      githubUrl: "https://github.com/aliabdelazim7/Student-Grades-Calculator",
      liveUrl: "#",
    },
    {
      title: "Random Number Generator",
      description: "Generates random numbers within custom ranges, with clean design and fast performance.",
      image: "/thumbnails-projects/random%20num.jpg",
      tech: ["JavaScript", "HTML", "CSS"],
      githubUrl: "https://github.com/aliabdelazim7/Random-Number-Generator",
      liveUrl: "#",
    },
    {
      title: "Admin Dashboard",
      description: "Modern admin dashboard with charts, data tables, and responsive dark theme layout.",
      image: "/thumbnails-projects/dashboard.jpg",
      tech: ["React", "Tailwind CSS", "Chart.js"],
      githubUrl: "https://github.com/aliabdelazim7/Admin-Dashboard",
      liveUrl: "#",
    },
    {
      title: "Blog",
      description: "A full-featured blog with authentication, markdown support, and a modern UI.",
      image: "/thumbnails-projects/blog.jpg",
      tech: ["React", "Node.js", "MongoDB"],
      githubUrl: "https://github.com/aliabdelazim7/Blog",
      liveUrl: "#",
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gradient-to-br from-[#0d1b3d] via-[#1a1a2e] to-[#0f0f23] scroll-mt-16">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black mb-4 bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto rounded-full mb-6 shadow-[0_0_10px_rgba(147,51,234,0.5)]"></div>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto">
            Here are some of my recent projects that showcase my skills in frontend development, 
            user experience design, and modern web technologies.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              <ProjectCard {...project} />
            </motion.div>
          ))}
        </div>

        {/* GitHub Call-to-Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gray-800/30 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              Want to see more projects?
            </h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Check out my GitHub profile to explore all my projects, contributions, and the latest code I'm working on.
            </p>
            <a
              href="https://github.com/aliabdelazim7"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-[0_0_20px_rgba(147,51,234,0.5)]"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 .5a12 12 0 0 0-3.79 23.4c.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.35-1.76-1.35-1.76-1.1-.76.08-.74.08-.74 1.22.09 1.86 1.25 1.86 1.25 1.08 1.85 2.83 1.32 3.52 1.01.11-.78.42-1.32.77-1.63-2.67-.3-5.47-1.34-5.47-5.97 0-1.32.47-2.4 1.24-3.25-.12-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.24a11.5 11.5 0 0 1 6 0c2.29-1.56 3.3-1.24 3.3-1.24.66 1.65.24 2.87.12 3.17.77.85 1.24 1.93 1.24 3.25 0 4.64-2.81 5.66-5.49 5.96.43.37.81 1.1.81 2.22v3.29c0 .32.21.7.82.58A12 12 0 0 0 12 .5Z"/>
              </svg>
              View on GitHub
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
