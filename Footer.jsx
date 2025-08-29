"use client";

import { motion } from "framer-motion";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-r from-[#0a0a0a] via-[#0f0f23] to-[#1a1a2e] border-t border-gray-700/50">
      <div className="container mx-auto px-6 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center space-y-4"
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-sm text-gray-300">
              © {currentYear} <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400 font-semibold">Ali Abdelazim</span>. All rights reserved.
            </div>
            
            <div className="flex items-center gap-6 text-sm text-gray-300">
              <a
                href="#about"
                className="hover:text-purple-400 transition-colors duration-200 font-medium"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                About
              </a>
              <a
                href="#projects"
                className="hover:text-purple-400 transition-colors duration-200 font-medium"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Projects
              </a>
              <a
                href="#skills"
                className="hover:text-purple-400 transition-colors duration-200 font-medium"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Skills
              </a>
              <a
                href="#contact"
                className="hover:text-purple-400 transition-colors duration-200 font-medium"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Contact
              </a>
              <div className="hidden sm:flex items-center gap-3">
                <a href="https://github.com/aliabdelazim7" aria-label="GitHub" target="_blank" rel="noopener" className="text-gray-300 hover:text-purple-400 transition-colors duration-200">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M12 .5a12 12 0 0 0-3.79 23.4c.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.35-1.76-1.35-1.76-1.1-.76.08-.74.08-.74 1.22.09 1.86 1.25 1.86 1.25 1.08 1.85 2.83 1.32 3.52 1.01.11-.78.42-1.32.77-1.63-2.67-.3-5.47-1.34-5.47-5.97 0-1.32.47-2.4 1.24-3.25-.12-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.24a11.5 11.5 0 0 1 6 0c2.29-1.56 3.3-1.24 3.3-1.24.66 1.65.24 2.87.12 3.17.77.85 1.24 1.93 1.24 3.25 0 4.64-2.81 5.66-5.49 5.96.43.37.81 1.1.81 2.22v3.29c0 .32.21.7.82.58A12 12 0 0 0 12 .5Z"/>
                  </svg>
                </a>
                <a href="https://www.linkedin.com/in/ali-abdelazim" aria-label="LinkedIn" target="_blank" rel="noopener" className="text-gray-300 hover:text-purple-400 transition-colors duration-200">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8h4V24h-4V8zm7.5 0h3.8v2.2h.05c.53-1 1.85-2.2 3.8-2.2 4.06 0 4.8 2.67 4.8 6.14V24h-4v-7.1c0-1.7-.03-3.88-2.37-3.88-2.37 0-2.74 1.85-2.74 3.76V24h-4V8z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-700/30">
            <p className="text-xs text-gray-400">
              Built with <span className="text-purple-400">React</span>, <span className="text-blue-400">Vite</span>, <span className="text-cyan-400">Tailwind CSS</span>, and <span className="text-green-400">Framer Motion</span>
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}

