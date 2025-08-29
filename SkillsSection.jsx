"use client";

import { motion } from "framer-motion";
import { Badge } from "./ui/badge.jsx";

export default function SkillsSection() {
  const skillCategories = [
    {
      category: "Frontend",
      skills: [
        { name: "React", level: 80 },
        { name: "Next.js", level: 65 },
        { name: "JavaScript", level: 90 },
        { name: "Tailwind CSS", level: 85 },
        { name: "HTML/CSS", level: 90 }
      ]
    },
    {
      category: "Backend",
      skills: [
        { name: "Node.js", level: 65 },
        { name: "Express.js", level: 70 },
        { name: "MongoDB", level: 80 },
        { name: "PostgreSQL", level: 80 },
        { name: "REST APIs", level: 85 },
        { name: "GraphQL", level: 75 }
      ]
    },
    {
      category: "DevOps & Tools",
      skills: [
        { name: "GitHub Actions", level: 85 },
        { name: "AWS", level: 70 },
        { name: "Git", level: 95 },
        { name: "Linux", level: 85 },
        { name: "Nginx", level: 75 }
      ]
    }
  ];

  const additionalSkills = [
    "Problem Solving", "System Design", "Code Review", "Agile/Scrum",
    "Testing", "Performance Optimization", "Security", "Microservices"
  ];

  return (
    <section id="skills" className="py-20 bg-gradient-to-br from-[#0f0f23] via-[#1a1a2e] to-[#16213e] scroll-mt-16">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black mb-4 bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">
            Skills & Expertise
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto rounded-full mb-6 shadow-[0_0_10px_rgba(147,51,234,0.5)]"></div>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            A comprehensive overview of my technical skills and proficiency levels 
            across different technologies and development areas.
          </p>
        </motion.div>

        {/* Technical Skills with Progress Bars */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: categoryIndex * 0.2 }}
              viewport={{ once: true }}
              className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50 hover:border-purple-500/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(147,51,234,0.2)]"
            >
              <h3 className="text-2xl font-bold mb-6 text-center text-white">{category.category}</h3>
              <div className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ 
                      duration: 0.6, 
                      delay: categoryIndex * 0.2 + skillIndex * 0.1 
                    }}
                    viewport={{ once: true }}
                    className="space-y-3"
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-gray-200">{skill.name}</span>
                      <span className="text-sm text-gray-400">{skill.level}%</span>
                    </div>
                    <div className="relative">
                      <div className="h-2 bg-gray-700 rounded-full" />
                      <motion.div
                        className="absolute top-0 left-0 h-2 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full shadow-[0_0_8px_rgba(147,51,234,0.6)]"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ 
                          duration: 1.5, 
                          delay: categoryIndex * 0.2 + skillIndex * 0.1 + 0.3,
                          ease: "easeOut"
                        }}
                        viewport={{ once: true }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Skills */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h3 className="text-2xl font-bold mb-8 text-white">Additional Expertise</h3>
          <div className="flex flex-wrap justify-center gap-6 max-w-4xl mx-auto">
            {additionalSkills.map((skill, index) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
              >
                <Badge 
                  variant="secondary" 
                  className="px-6 py-3 text-sm font-medium bg-gray-800/50 border border-gray-600 text-gray-200 hover:bg-purple-600 hover:text-white hover:border-purple-500 transition-all duration-300 cursor-default shadow-[0_0_10px_rgba(147,51,234,0.3)] rounded-full"
                >
                  {skill}
                </Badge>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Skills Summary */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="space-y-2">
              <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500">1+</div>
              <div className="text-gray-300">Years Experience</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500">20+</div>
              <div className="text-gray-300">Projects Completed</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500">15+</div>
              <div className="text-gray-300">Technologies Mastered</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

