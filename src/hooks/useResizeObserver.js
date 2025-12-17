import { useEffect, useRef, useState } from 'react';

/**
 * Custom hook for ResizeObserver API
 * Tracks element dimensions and updates on resize
 * 
 * @param {Object} options - ResizeObserver options
 * @returns {Array} [ref, dimensions] - ref to attach to element, dimensions object
 */
export function useResizeObserver(options = {}) {
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const ref = useRef(null);
  const observerRef = useRef(null);

  useEffect(() => {
    if (!ref.current) return;

    // Create ResizeObserver instance
    observerRef.current = new ResizeObserver((entries) => {
      if (entries.length === 0) return;
      
      const entry = entries[0];
      const { width, height } = entry.contentRect;
      
      setDimensions({ width, height });
    });

    // Start observing
    observerRef.current.observe(ref.current, options);

    // Cleanup
    return () => {
      if (observerRef.current && ref.current) {
        observerRef.current.unobserve(ref.current);
      }
    };
  }, [options]);

  return [ref, dimensions];
}

/**
 * Hook for observing multiple elements
 */
export function useMultipleResizeObserver(elements) {
  const [dimensionsMap, setDimensionsMap] = useState(new Map());
  const observerRef = useRef(null);

  useEffect(() => {
    if (!elements || elements.length === 0) return;

    observerRef.current = new ResizeObserver((entries) => {
      setDimensionsMap((prev) => {
        const newMap = new Map(prev);
        entries.forEach((entry) => {
          const { width, height } = entry.contentRect;
          const elementId = entry.target.dataset.elementId;
          if (elementId) {
            newMap.set(elementId, { width, height });
          }
        });
        return newMap;
      });
    });

    elements.forEach((element) => {
      if (element.ref?.current) {
        observerRef.current.observe(element.ref.current);
      }
    });

    return () => {
      if (observerRef.current) {
        elements.forEach((element) => {
          if (element.ref?.current) {
            observerRef.current.unobserve(element.ref.current);
          }
        });
      }
    };
  }, [elements]);

  return dimensionsMap;
}

