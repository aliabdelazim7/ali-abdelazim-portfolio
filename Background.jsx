"use client";

export default function Background() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Simple Static Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#0f0f23] to-[#1a1a2e]" />
      
      {/* Minimal Floating Elements - Only 3 total */}
      <div className="absolute inset-0">
        {/* Single Triangle */}
        <div className="absolute w-3 h-3 border border-purple-500/10 left-1/4 top-1/4" />
        
        {/* Single Circle */}
        <div className="absolute w-2 h-2 bg-blue-500/10 rounded-full left-3/4 top-1/3" />
        
        {/* Single Square */}
        <div className="absolute w-2 h-2 border border-cyan-500/10 left-1/2 bottom-1/4" />
      </div>

      {/* Simple Wave Effect - Static */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          className="w-full h-24 text-purple-500/5"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
            fill="currentColor"
          />
        </svg>
      </div>
    </div>
  );
}


