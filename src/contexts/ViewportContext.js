import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getViewportDimensions, debounce } from '../utils/viewport';

const ViewportContext = createContext(null);

/**
 * ViewportProvider component
 * Tracks viewport dimensions and provides viewport-aware utilities
 */
export function ViewportProvider({ children }) {
  const [viewport, setViewport] = useState(() => getViewportDimensions());

  useEffect(() => {
    // Debounced resize handler to prevent layout thrashing
    const handleResize = debounce(() => {
      setViewport(getViewportDimensions());
    }, 150);

    window.addEventListener('resize', handleResize);
    
    // Initial measurement
    setViewport(getViewportDimensions());

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const value = {
    viewport,
    width: viewport.width,
    height: viewport.height,
  };

  return (
    <ViewportContext.Provider value={value}>
      {children}
    </ViewportContext.Provider>
  );
}

/**
 * Hook to use viewport context
 */
export function useViewport() {
  const context = useContext(ViewportContext);
  if (!context) {
    throw new Error('useViewport must be used within ViewportProvider');
  }
  return context;
}

