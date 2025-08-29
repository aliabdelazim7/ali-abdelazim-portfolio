"use client";

import { motion, useScroll } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-blue-500 to-purple-500 origin-left z-50"
      style={{ 
        scaleX: scrollYProgress,
        transformOrigin: "0% 50%"
      }}
      initial={{ scaleX: 0 }}
      animate={{ scaleX: scrollYProgress }}
      transition={{ 
        duration: 0.1,
        ease: [0.25, 0.46, 0.45, 0.94]
      }}
    />
  );
}
