import { useState, useEffect } from 'react';

// Responsive utility functions and hooks for all screen sizes

// Screen size breakpoints (matching CSS media queries)
export const BREAKPOINTS = {
  XS: 320,
  SM: 576,
  MD: 768,
  LG: 992,
  XL: 1200,
  '2XL': 1536
};

// Hook to get current screen size
export const useScreenSize = () => {
  const [screenSize, setScreenSize] = useState('2XL');

  useEffect(() => {
    const updateScreenSize = () => {
      const width = window.innerWidth;
      
      if (width >= BREAKPOINTS['2XL']) {
        setScreenSize('2XL');
      } else if (width >= BREAKPOINTS.XL) {
        setScreenSize('XL');
      } else if (width >= BREAKPOINTS.LG) {
        setScreenSize('LG');
      } else if (width >= BREAKPOINTS.MD) {
        setScreenSize('MD');
      } else if (width >= BREAKPOINTS.SM) {
        setScreenSize('SM');
      } else {
        setScreenSize('XS');
      }
    };

    updateScreenSize();
    window.addEventListener('resize', updateScreenSize);
    
    return () => window.removeEventListener('resize', updateScreenSize);
  }, []);

  return screenSize;
};

// Hook to check if screen is mobile
export const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkIsMobile = () => {
      setIsMobile(window.innerWidth < BREAKPOINTS.MD);
    };

    checkIsMobile();
    window.addEventListener('resize', checkIsMobile);
    
    return () => window.removeEventListener('resize', checkIsMobile);
  }, []);

  return isMobile;
};

// Hook to check if screen is tablet
export const useIsTablet = () => {
  const [isTablet, setIsTablet] = useState(false);

  useEffect(() => {
    const checkIsTablet = () => {
      const width = window.innerWidth;
      setIsTablet(width >= BREAKPOINTS.MD && width < BREAKPOINTS.LG);
    };

    checkIsTablet();
    window.addEventListener('resize', checkIsTablet);
    
    return () => window.removeEventListener('resize', checkIsTablet);
  }, []);

  return isTablet;
};

// Hook to check if screen is desktop
export const useIsDesktop = () => {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkIsDesktop = () => {
      setIsDesktop(window.innerWidth >= BREAKPOINTS.LG);
    };

    checkIsDesktop();
    window.addEventListener('resize', checkIsDesktop);
    
    return () => window.removeEventListener('resize', checkIsDesktop);
  }, []);

  return isDesktop;
};

// Hook to check if screen is large desktop
export const useIsLargeDesktop = () => {
  const [isLargeDesktop, setIsLargeDesktop] = useState(false);

  useEffect(() => {
    const checkIsLargeDesktop = () => {
      setIsLargeDesktop(window.innerWidth >= BREAKPOINTS.XL);
    };

    checkIsLargeDesktop();
    window.addEventListener('resize', checkIsLargeDesktop);
    
    return () => window.removeEventListener('resize', checkIsLargeDesktop);
  }, []);

  return isLargeDesktop;
};

// Hook to check if screen is 2K or higher
export const useIs2K = () => {
  const [is2K, setIs2K] = useState(false);

  useEffect(() => {
    const checkIs2K = () => {
      setIs2K(window.innerWidth >= BREAKPOINTS['2XL']);
    };

    checkIs2K();
    window.addEventListener('resize', checkIs2K);
    
    return () => window.removeEventListener('resize', checkIs2K);
  }, []);

  return is2K;
};

// Utility function to get responsive class based on screen size
export const getResponsiveClass = (baseClass, responsiveVariants) => {
  const screenSize = useScreenSize();
  return responsiveVariants[screenSize] || baseClass;
};

// Utility function to get responsive value based on screen size
export const getResponsiveValue = (responsiveValues) => {
  const screenSize = useScreenSize();
  return responsiveValues[screenSize] || responsiveValues.default;
};

// Responsive text size classes
export const RESPONSIVE_TEXT_SIZES = {
  XS: {
    'hero-title': 'text-2xl',
    'hero-subtitle': 'text-lg',
    'hero-description': 'text-sm',
    'section-title': 'text-2xl',
    'section-subtitle': 'text-base',
    'body': 'text-sm'
  },
  SM: {
    'hero-title': 'text-3xl',
    'hero-subtitle': 'text-xl',
    'hero-description': 'text-base',
    'section-title': 'text-2xl',
    'section-subtitle': 'text-lg',
    'body': 'text-base'
  },
  MD: {
    'hero-title': 'text-4xl',
    'hero-subtitle': 'text-2xl',
    'hero-description': 'text-lg',
    'section-title': 'text-3xl',
    'section-subtitle': 'text-xl',
    'body': 'text-base'
  },
  LG: {
    'hero-title': 'text-5xl',
    'hero-subtitle': 'text-3xl',
    'hero-description': 'text-xl',
    'section-title': 'text-4xl',
    'section-subtitle': 'text-2xl',
    'body': 'text-lg'
  },
  XL: {
    'hero-title': 'text-6xl',
    'hero-subtitle': 'text-4xl',
    'hero-description': 'text-xl',
    'section-title': 'text-5xl',
    'section-subtitle': 'text-3xl',
    'body': 'text-lg'
  },
  '2XL': {
    'hero-title': 'text-7xl',
    'hero-subtitle': 'text-5xl',
    'hero-description': 'text-2xl',
    'section-title': 'text-6xl',
    'section-subtitle': 'text-4xl',
    'body': 'text-xl'
  }
};

// Responsive spacing classes
export const RESPONSIVE_SPACING = {
  XS: {
    'section-padding': 'py-8 px-4',
    'container-padding': 'px-4',
    'card-padding': 'p-4',
    'button-padding': 'px-4 py-2',
    'gap': 'gap-4'
  },
  SM: {
    'section-padding': 'py-12 px-6',
    'container-padding': 'px-6',
    'card-padding': 'p-6',
    'button-padding': 'px-6 py-3',
    'gap': 'gap-6'
  },
  MD: {
    'section-padding': 'py-16 px-8',
    'container-padding': 'px-8',
    'card-padding': 'p-8',
    'button-padding': 'px-8 py-4',
    'gap': 'gap-8'
  },
  LG: {
    'section-padding': 'py-20 px-10',
    'container-padding': 'px-10',
    'card-padding': 'p-10',
    'button-padding': 'px-10 py-5',
    'gap': 'gap-10'
  },
  XL: {
    'section-padding': 'py-24 px-12',
    'container-padding': 'px-12',
    'card-padding': 'p-12',
    'button-padding': 'px-12 py-6',
    'gap': 'gap-12'
  },
  '2XL': {
    'section-padding': 'py-28 px-16',
    'container-padding': 'px-16',
    'card-padding': 'p-16',
    'button-padding': 'px-16 py-8',
    'gap': 'gap-16'
  }
};

// Responsive grid classes
export const RESPONSIVE_GRID = {
  XS: {
    'projects': 'grid-cols-1',
    'skills': 'grid-cols-1',
    'about': 'grid-cols-1'
  },
  SM: {
    'projects': 'grid-cols-2',
    'skills': 'grid-cols-2',
    'about': 'grid-cols-1'
  },
  MD: {
    'projects': 'grid-cols-2',
    'skills': 'grid-cols-2',
    'about': 'grid-cols-2'
  },
  LG: {
    'projects': 'grid-cols-3',
    'skills': 'grid-cols-3',
    'about': 'grid-cols-2'
  },
  XL: {
    'projects': 'grid-cols-3',
    'skills': 'grid-cols-3',
    'about': 'grid-cols-2'
  },
  '2XL': {
    'projects': 'grid-cols-4',
    'skills': 'grid-cols-3',
    'about': 'grid-cols-2'
  }
};

// Hook to get responsive text size
export const useResponsiveTextSize = (textType) => {
  const screenSize = useScreenSize();
  return RESPONSIVE_TEXT_SIZES[screenSize]?.[textType] || RESPONSIVE_TEXT_SIZES.MD[textType];
};

// Hook to get responsive spacing
export const useResponsiveSpacing = (spacingType) => {
  const screenSize = useScreenSize();
  return RESPONSIVE_SPACING[screenSize]?.[spacingType] || RESPONSIVE_SPACING.MD[spacingType];
};

// Hook to get responsive grid
export const useResponsiveGrid = (gridType) => {
  const screenSize = useScreenSize();
  return RESPONSIVE_GRID[screenSize]?.[gridType] || RESPONSIVE_GRID.MD[gridType];
};

// Utility function to check if element is in viewport
export const useInViewport = (ref, options = {}) => {
  const [isInViewport, setIsInViewport] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setIsInViewport(entry.isIntersecting);
    }, options);

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [ref, options]);

  return isInViewport;
};

// Utility function to handle responsive image loading
export const useResponsiveImage = (imageSrc, screenSize) => {
  const [imageUrl, setImageUrl] = useState(imageSrc);

  useEffect(() => {
    // You can implement logic here to load different image sizes based on screen size
    // For now, we'll just use the original image
    setImageUrl(imageSrc);
  }, [imageSrc, screenSize]);

  return imageUrl;
};

// Utility function to get device pixel ratio
export const useDevicePixelRatio = () => {
  const [pixelRatio, setPixelRatio] = useState(1);

  useEffect(() => {
    setPixelRatio(window.devicePixelRatio || 1);
  }, []);

  return pixelRatio;
};

// Utility function to check if device supports touch
export const useTouchSupport = () => {
  const [supportsTouch, setSupportsTouch] = useState(false);

  useEffect(() => {
    setSupportsTouch('ontouchstart' in window || navigator.maxTouchPoints > 0);
  }, []);

  return supportsTouch;
};

// Utility function to check if device is low-end
export const useIsLowEndDevice = () => {
  const [isLowEnd, setIsLowEnd] = useState(false);

  useEffect(() => {
    const checkLowEnd = () => {
      // Check for low-end device indicators
      const memory = navigator.deviceMemory || 4;
      const cores = navigator.hardwareConcurrency || 4;
      const connection = navigator.connection;
      
      const isLowEndDevice = memory < 4 || cores < 4 || 
        (connection && connection.effectiveType === 'slow-2g');
      
      setIsLowEnd(isLowEndDevice);
    };

    checkLowEnd();
  }, []);

  return isLowEnd;
};

// Export all hooks and utilities
export default {
  useScreenSize,
  useIsMobile,
  useIsTablet,
  useIsDesktop,
  useIsLargeDesktop,
  useIs2K,
  useResponsiveTextSize,
  useResponsiveSpacing,
  useResponsiveGrid,
  useInViewport,
  useResponsiveImage,
  useDevicePixelRatio,
  useTouchSupport,
  useIsLowEndDevice,
  BREAKPOINTS,
  RESPONSIVE_TEXT_SIZES,
  RESPONSIVE_SPACING,
  RESPONSIVE_GRID
};
