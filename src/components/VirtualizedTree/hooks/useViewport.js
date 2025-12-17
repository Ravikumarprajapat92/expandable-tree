import { useState, useEffect, useRef } from 'react';
import { useResizeObserver } from '../../../hooks/useResizeObserver';
import { throttle } from '../../../utils/viewport';

/**
 * Hook for tracking viewport dimensions of a specific container
 */
export function useViewport(containerRef) {
  const [viewport, setViewport] = useState({ width: 0, height: 0 });
  const [ref, dimensions] = useResizeObserver();

  useEffect(() => {
    if (containerRef) {
      // Use provided ref
      if (containerRef.current) {
        const updateViewport = () => {
          const rect = containerRef.current.getBoundingClientRect();
          setViewport({
            width: rect.width,
            height: rect.height,
          });
        };
        
        updateViewport();
        
        const resizeObserver = new ResizeObserver(
          throttle(updateViewport, 16) // ~60fps
        );
        resizeObserver.observe(containerRef.current);
        
        return () => {
          resizeObserver.disconnect();
        };
      }
    } else {
      // Use internal ref
      if (dimensions.width > 0 || dimensions.height > 0) {
        setViewport(dimensions);
      }
    }
  }, [containerRef, dimensions]);

  return containerRef ? { viewport } : { ref, viewport };
}

