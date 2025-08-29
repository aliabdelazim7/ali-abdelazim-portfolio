"use client";

import { motion } from "framer-motion";
import { Button } from "./ui/button.jsx";

export default function HeroSection() {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="min-h-[80vh] md:min-h-screen flex items-center justify-center relative overflow-hidden scroll-mt-16 px-4 sm:px-6 lg:px-8">
      {/* Enhanced Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#120816] via-[#0f172a] to-[#0d1b3d]">
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent will-change-transform"
          animate={{ x: ["-50%", "50%"] }}
          transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Enhanced Watermark Effect - Responsive */}
        <motion.div
          className="pointer-events-none absolute inset-0 flex items-center justify-center select-none"
          initial={{ opacity: 0.03, scale: 1 }}
          animate={{ opacity: [0.02, 0.05, 0.02], rotate: [0, 3, 0], scale: [1, 1.01, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden
        >
          <div className="hero-watermark text-[4rem] sm:text-[6rem] md:text-[10rem] lg:text-[14rem] xl:text-[16rem] 2xl:text-[18rem] font-black tracking-tighter leading-none whitespace-nowrap text-foreground/8 bg-gradient-to-r from-foreground/10 to-transparent bg-clip-text">
            ALI ABDELAZIM
          </div>
        </motion.div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Enhanced Name with Glow Effect - Responsive */}
          <motion.h1
            className="hero-title text-[2.5rem] sm:text-[3.5rem] md:text-[5rem] lg:text-[6rem] xl:text-[7rem] 2xl:text-[8rem] font-black mb-4 leading-tight tracking-tight bg-gradient-to-r from-white via-gray-100 to-gray-300 bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          >
            Ali Abdelazim
          </motion.h1>

          {/* Enhanced Secondary Title - Responsive */}
          <motion.h2
            className="hero-subtitle text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-300 mb-4 sm:mb-6 tracking-wide"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          >
            Full-Stack Developer
          </motion.h2>

          {/* Enhanced Description with Icons - Responsive */}
          <motion.div
            className="hero-description text-sm sm:text-base md:text-lg lg:text-xl text-gray-400 mb-8 sm:mb-12 max-w-3xl mx-auto leading-relaxed px-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
          >
            <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-4 mb-4 text-sm sm:text-base">
              <span className="flex items-center gap-1 sm:gap-2">
                <span className="text-blue-400 text-lg sm:text-xl">⚛️</span>
                <span>React.js</span>
              </span>
              <span className="flex items-center gap-1 sm:gap-2">
                <span className="text-green-400 text-lg sm:text-xl">🟢</span>
                <span>Node.js</span>
              </span>
              <span className="flex items-center gap-1 sm:gap-2">
                <span className="text-yellow-400 text-lg sm:text-xl">🍃</span>
                <span>MongoDB</span>
              </span>
            </div>
            <p className="text-gray-300 text-sm sm:text-base lg:text-lg">
              Crafting scalable web applications with modern technologies. 
              Building robust backends and intuitive frontends that deliver exceptional user experiences.
            </p>
          </motion.div>

          {/* Enhanced CTA Buttons - Responsive */}
          <motion.div
            className="hero-buttons flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.7 }}
          >
            {/* Filled Button with Gradient */}
            <Button
              size="lg"
              onClick={() => scrollToSection("projects")}
              className="btn-large w-full sm:w-auto px-6 sm:px-8 lg:px-10 py-3 sm:py-4 text-base sm:text-lg font-bold bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white transition-all duration-300 transform hover:scale-105 hover:shadow-[0_0_30px_rgba(147,51,234,0.5)] border-0"
            >
              View My Work
            </Button>
            
            {/* Outlined Button */}
            <Button
              variant="outline"
              size="lg"
              onClick={() => scrollToSection("contact")}
              className="btn-medium w-full sm:w-auto px-6 sm:px-8 lg:px-10 py-3 sm:py-4 text-base sm:text-lg font-bold border-2 border-gray-400 text-gray-300 hover:bg-gray-400 hover:text-gray-900 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1"
            >
              Contact Me
            </Button>
          </motion.div>
        </motion.div>

        {/* Enhanced Scroll Indicator - Responsive */}
        <motion.div
          className="hero-scroll-indicator absolute bottom-4 sm:bottom-6 lg:bottom-8 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
        >
          <motion.div
            className="w-5 h-8 sm:w-6 sm:h-10 border-2 border-gray-400 rounded-full flex justify-center"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <motion.div
              className="w-1 h-2 sm:h-3 bg-gray-400 rounded-full mt-2"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

