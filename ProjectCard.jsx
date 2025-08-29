"use client";

import { motion } from "framer-motion";

export default function ProjectCard({ title, description, image, tech, githubUrl, liveUrl, className = "" }) {
  // Validate that githubUrl is a valid URL
  const isValidGithubUrl = githubUrl && githubUrl !== "#" && githubUrl.startsWith("https://");
  const isValidLiveUrl = liveUrl && liveUrl !== "#" && liveUrl.startsWith("https://");
  
  return (
    <div className={`bg-gray-900/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 hover:border-purple-500/50 transition-all duration-500 hover:shadow-[0_0_30px_rgba(147,51,234,0.3)] group ${className}`}>
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={`${title} project screenshot`}
          className="w-full h-48 md:h-52 object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
        {/* Enhanced Button Container - Fixed Position */}
        <div className="absolute top-4 right-4 flex gap-2 opacity-100 transition-all duration-300 z-10">
          {isValidGithubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-gray-800/90 hover:bg-purple-600 text-white text-sm font-semibold rounded-full transition-all duration-200 hover:scale-105 backdrop-blur-sm shadow-lg hover:shadow-[0_0_15px_rgba(147,51,234,0.4)] cursor-pointer border-2 border-transparent hover:border-purple-400"
              aria-label={`View ${title} source code on GitHub`}

            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="inline mr-2">
                <path d="M12 .5a12 12 0 0 0-3.79 23.4c.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.35-1.76-1.35-1.76-1.1-.76.08-.74.08-.74 1.22.09 1.86 1.25 1.86 1.25 1.08 1.85 2.83 1.32 3.52 1.01.11-.78.42-1.32.77-1.63-2.67-.3-5.47-1.34-5.47-5.97 0-1.32.47-2.4 1.24-3.25-.12-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.24a11.5 11.5 0 0 1 6 0c2.29-1.56 3.3-1.24 3.3-1.24.66 1.65.24 2.87.12 3.17.77.85 1.24 1.93 1.24 3.25 0 4.64-2.81 5.66-5.49 5.96.43.37.81 1.1.81 2.22v3.29c0 .32.21.7.82.58A12 12 0 0 0 12 .5Z"/>
              </svg>
              Code
            </a>
          )}
          {isValidLiveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold rounded-full transition-all duration-200 hover:scale-105 shadow-lg hover:shadow-[0_0_15px_rgba(147,51,234,0.4)] cursor-pointer"
              aria-label={`View ${title} live demo`}

            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="inline mr-2">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              Demo
            </a>
          )}
        </div>

        {/* Subtle Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-purple-400 transition-colors duration-200">
          {title}
        </h3>
        <p className="text-gray-300 mb-4 leading-relaxed">
          {description}
        </p>
        
        <div className="flex flex-wrap gap-2">
          {tech.map((technology, index) => (
            <span
              key={index}
              className="px-3 py-1 text-xs font-medium bg-gray-800/50 border border-gray-600 text-gray-300 rounded-full hover:bg-purple-600 hover:text-white hover:border-purple-500 transition-all duration-200"
            >
              {technology}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

