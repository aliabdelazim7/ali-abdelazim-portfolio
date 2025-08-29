"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Toaster } from "sonner";
import HeroSection from "./HeroSection.jsx";
import AboutSection from "./AboutSection.jsx";
import SkillsSection from "./SkillsSection.jsx";
import ProjectsSection from "./ProjectsSection.jsx";
import ContactSection from "./ContactSection.jsx";
import Footer from "./Footer.jsx";
import Background from "./Background.jsx";
import Header from "./Header.jsx";
import ScrollProgress from "./ScrollProgress.jsx";
import { useActiveSection } from "./useActiveSection.js";

export default function App() {
  const currentSection = useActiveSection();

  // Optimized animation variants for better performance
  const sectionVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.25, 0.46, 0.45, 0.94], // Custom easing for smoother motion
        staggerChildren: 0.1
      }
    }
  };

  return (
    <>
      <Background />
      <ScrollProgress />
      <Header currentSection={currentSection} />
      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key="hero"
            variants={sectionVariants}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <HeroSection />
          </motion.div>
          
          <motion.div
            key="about"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <AboutSection />
          </motion.div>
          
          <motion.div
            key="skills"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <SkillsSection />
          </motion.div>
          
          <motion.div
            key="projects"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <ProjectsSection />
          </motion.div>
          
          <motion.div
            key="contact"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <ContactSection />
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      <Toaster />
    </>
  );
}

