"use client";

import { useEffect, useState, useCallback } from "react";

export default function Header({ currentSection = 'hero' }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Optimized scroll handler with throttling
  const onScroll = useCallback(() => {
    setScrolled(window.scrollY > 8);
  }, []);

  useEffect(() => {
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [onScroll]);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (mobileMenuOpen && !event.target.closest('.mobile-menu-container')) {
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [mobileMenuOpen]);

  const navItems = [
    { id: 'hero', label: 'Home', href: '#hero' },
    { id: 'about', label: 'About', href: '#about' },
    { id: 'skills', label: 'Skills', href: '#skills' },
    { id: 'projects', label: 'Projects', href: '#projects' },
    { id: 'contact', label: 'Contact', href: '#contact' }
  ];

  const linkClass = "px-3 py-2 text-sm font-medium text-gray-300 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500/40 rounded-md transition-all duration-200 ease-out relative hover:bg-gray-800/50";

  // Optimized smooth scroll with better performance
  const scrollTo = useCallback((id) => {
    const el = document.getElementById(id);
    if (el) {
      const headerHeight = 80; // Approximate header height
      const elementPosition = el.offsetTop - headerHeight;
      
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
      
      // Close mobile menu after navigation
      setMobileMenuOpen(false);
    }
  }, []);

  const refreshPage = () => {
    window.location.reload();
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <header
      className={`sticky top-0 z-40 backdrop-blur-md supports-[backdrop-filter]:bg-black/60 transition-all duration-300 ease-out ${
        scrolled ? "border-b border-gray-700/50 shadow-lg bg-black/80" : "bg-black/40"
      }`}
      role="banner"
    >
      <div className="container mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <button
          className="text-lg font-bold tracking-wide hover:text-purple-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500/40 rounded-md transition-all duration-200 ease-out text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-300 hover:scale-105"
          onClick={refreshPage}
          aria-label="Refresh page"
        >
          Ali Abdelazim
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Main">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`${linkClass} ${currentSection === item.id ? 'text-purple-400 bg-purple-500/10' : ''}`}
              onClick={() => scrollTo(item.id)}
            >
              {item.label}
              {currentSection === item.id && (
                <div className="absolute bottom-0 left-1/2 w-1 h-1 bg-purple-400 rounded-full animate-pulse" />
              )}
            </button>
          ))}
          
          <div className="flex items-center gap-3 ml-4">
            <a
              href="https://github.com/aliabdelazim7"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-gray-600/60 text-gray-300 hover:text-white hover:border-purple-500/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500/40 transition-all duration-200 ease-out hover:scale-110 hover:bg-gray-800/50"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M12 .5a12 12 0 0 0-3.79 23.4c.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.35-1.76-1.35-1.76-1.1-.76.08-.74.08-.74 1.22.09 1.86 1.25 1.86 1.25 1.08 1.85 2.83 1.32 3.52 1.01.11-.78.42-1.32.77-1.63-2.67-.3-5.47-1.34-5.47-5.97 0-1.32.47-2.4 1.24-3.25-.12-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.24a11.5 11.5 0 0 1 6 0c2.29-1.56 3.3-1.24 3.3-1.24.66 1.65.24 2.87.12 3.17.77.85 1.24 1.93 1.24 3.25 0 4.64-2.81 5.66-5.49 5.96.43.37.81 1.1.81 2.22v3.29c0 .32.21.7.82.58A12 12 0 0 0 12 .5Z"/>
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/ali-abdelazim"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-gray-600/60 text-gray-300 hover:text-white hover:border-purple-500/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500/40 transition-all duration-200 ease-out hover:scale-110 hover:bg-gray-800/50"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8h4V24h-4V8zm7.5 0h3.8v2.2h.05c.53-1 1.85-2.2 3.8-2.2 4.06 0 4.8 2.67 4.8 6.14V24h-4v-7.1c0-1.7-.03-3.88-2.37-3.88-2.37 0-2.74 1.85-2.74 3.76V24h-4V8z"/>
              </svg>
            </a>
          </div>
        </nav>

        {/* Mobile Navigation Toggle */}
        <button
          className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-gray-300 hover:text-white hover:bg-gray-800/50 focus:outline-none focus:ring-2 focus:ring-purple-500/40 transition-all duration-200"
          onClick={toggleMobileMenu}
          aria-label="Toggle mobile menu"
          aria-expanded={mobileMenuOpen}
        >
          <svg
            className={`h-6 w-6 transition-transform duration-200 ${mobileMenuOpen ? 'rotate-180' : ''}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      <div className={`mobile-menu-container md:hidden transition-all duration-300 ease-out overflow-hidden ${
        mobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <div className="bg-black/95 backdrop-blur-md border-t border-gray-700/50">
          <nav className="px-4 py-4 space-y-2" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <button
                key={item.id}
                className={`w-full text-left px-4 py-3 text-base font-medium rounded-lg transition-all duration-200 ${
                  currentSection === item.id 
                    ? 'text-purple-400 bg-purple-500/20 border border-purple-500/30' 
                    : 'text-gray-300 hover:text-white hover:bg-gray-800/50'
                }`}
                onClick={() => scrollTo(item.id)}
              >
                <div className="flex items-center justify-between">
                  <span>{item.label}</span>
                  {currentSection === item.id && (
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse" />
                  )}
                </div>
              </button>
            ))}
            
            {/* Mobile Social Links */}
            <div className="pt-4 border-t border-gray-700/50">
              <div className="flex items-center justify-center gap-4">
                <a
                  href="https://github.com/aliabdelazim7"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-gray-600/60 text-gray-300 hover:text-white hover:border-purple-500/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500/40 transition-all duration-200 hover:scale-110 hover:bg-gray-800/50"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M12 .5a12 12 0 0 0-3.79 23.4c.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.35-1.76-1.35-1.76-1.1-.76.08-.74.08-.74 1.22.09 1.86 1.25 1.86 1.25 1.08 1.85 2.83 1.32 3.52 1.01.11-.78.42-1.32.77-1.63-2.67-.3-5.47-1.34-5.47-5.97 0-1.32.47-2.4 1.24-3.25-.12-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.24a11.5 11.5 0 0 1 6 0c2.29-1.56 3.3-1.24 3.3-1.24.66 1.65.24 2.87.12 3.17.77.85 1.24 1.93 1.24 3.25 0 4.64-2.81 5.66-5.49 5.96.43.37.81 1.1.81 2.22v3.29c0 .32.21.7.82.58A12 12 0 0 0 12 .5Z"/>
                  </svg>
                </a>
                <a
                  href="https://www.linkedin.com/in/ali-abdelazim"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-gray-600/60 text-gray-300 hover:text-white hover:border-purple-500/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500/40 transition-all duration-200 hover:scale-110 hover:bg-gray-800/50"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8h4V24h-4V8zm7.5 0h3.8v2.2h.05c.53-1 1.85-2.2 3.8-2.2 4.06 0 4.8 2.67 4.8 6.14V24h-4v-7.1c0-1.7-.03-3.88-2.37-3.88-2.37 0-2.74 1.85-2.74 3.76V24h-4V8z"/>
                  </svg>
                </a>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}


