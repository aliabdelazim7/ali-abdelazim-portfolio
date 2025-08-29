"use client";

import { motion } from "framer-motion";
import { Badge } from "./ui/badge.jsx";

export default function AboutSection() {
  const skills = [
    "Node.js", "Express.js", "React", "MongoDB", "Docker", "GitHub Actions",
    "TypeScript", "JavaScript", "Next.js", "Tailwind CSS"
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-[#0a0a0a] via-[#0f0f23] to-[#1a1a2e] scroll-mt-16">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black mb-4 bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto rounded-full shadow-[0_0_10px_rgba(147,51,234,0.5)]"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1"
          >
            <div className="space-y-6">
              <p className="text-lg text-gray-300 leading-relaxed">
                I'm a passionate <span className="text-blue-400 font-semibold">Full-Stack Developer</span> with expertise in modern web technologies. 
                I specialize in building scalable, efficient web applications using cutting-edge 
                technologies like <span className="text-green-400 font-semibold">Node.js</span>, <span className="text-cyan-400 font-semibold">React</span>, and cloud services.
              </p>
              
              <p className="text-lg text-gray-300 leading-relaxed">
                My approach combines strong problem-solving skills with a focus on creating 
                maintainable, scalable applications. I thrive in collaborative environments 
                and enjoy working with teams to deliver exceptional user experiences.
              </p>

              <div className="space-y-4">
                <h3 className="text-xl font-bold text-white">Core Strengths:</h3>
                <ul className="space-y-3 text-gray-300">
                  <li className="flex items-center">
                    <span className="w-3 h-3 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full mr-3 shadow-[0_0_8px_rgba(147,51,234,0.6)]"></span>
                    Problem-solving and analytical thinking
                  </li>
                  <li className="flex items-center">
                    <span className="w-3 h-3 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full mr-3 shadow-[0_0_8px_rgba(147,51,234,0.6)]"></span>
                    Building scalable web applications
                  </li>
                  <li className="flex items-center">
                    <span className="w-3 h-3 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full mr-3 shadow-[0_0_8px_rgba(147,51,234,0.6)]"></span>
                    Collaborative teamwork and communication
                  </li>
                  <li className="flex items-center">
                    <span className="w-3 h-3 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full mr-3 shadow-[0_0_8px_rgba(147,51,234,0.6)]"></span>
                    Continuous learning and adaptation
                  </li>
                </ul>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-bold text-white">Technologies I Work With:</h3>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill, index) => (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <Badge variant="secondary" className="px-3 py-1 text-sm bg-gray-800/50 border border-gray-600 text-gray-200 hover:bg-gray-700/50 transition-all duration-300">
                        {skill}
                      </Badge>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2 flex justify-center"
          >
            <div className="relative max-w-[18rem] md:max-w-none">
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-purple-500/30 to-blue-500/30 rounded-full blur-3xl"
                animate={{
                  scale: [1, 1.1, 1],
                  rotate: [0, 180, 360],
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />
              <img
                src="/avatar.jpg"
                alt="Portrait of Ali Abdelazim"
                className="relative w-64 h-64 md:w-80 md:h-80 rounded-full object-cover border-4 border-gray-800 shadow-2xl shadow-[0_0_30px_rgba(147,51,234,0.3)]"
                onError={(e) => {
                  console.error('Failed to load avatar image');
                  const target = e.target;
                  target.src = "https://placehold.co/300x300?text=AA";
                }}
                onLoad={() => {
                  console.log('Avatar image loaded successfully');
                }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

