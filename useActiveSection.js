import { useState, useEffect } from 'react';

export const useActiveSection = () => {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'skills', 'projects', 'contact'];
      const scrollPosition = window.scrollY;
      
      // For the very top of the page, always show hero
      if (scrollPosition < 100) {
        setActiveSection(prev => {
          if (prev !== 'hero') {
            return 'hero';
          }
          return prev;
        });
        return;
      }

      // Find which section is currently most visible
      let currentSection = 'hero';
      
      for (let i = 0; i < sections.length; i++) {
        const section = document.getElementById(sections[i]);
        if (section) {
          const rect = section.getBoundingClientRect();
          
          // If section is in the viewport (with some margin)
          if (rect.top <= 200 && rect.bottom >= 200) {
            currentSection = sections[i];
            break;
          }
        }
      }
      
      // Only update if section actually changed
      setActiveSection(prev => {
        if (prev !== currentSection) {
          return currentSection;
        }
        return prev;
      });
    };

    // Set initial section
    handleScroll();
    
    // Add scroll listener
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return activeSection;
};
