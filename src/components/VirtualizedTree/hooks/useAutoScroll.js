import { useRef, useCallback } from 'react';
import { getDistanceFromBottom, isNearBottom } from '../../../utils/viewport';

const SCROLL_THRESHOLD = 100; // Pixels from bottom to trigger auto-scroll
const SCROLL_BEHAVIOR = 'smooth';

/**
 * Hook for auto-scrolling when nodes are expanded near viewport bottom
 */
export function useAutoScroll() {
  const scrollTimeoutRef = useRef(null);

  /**
   * Scroll to keep element visible after expansion
   */
  const scrollToKeepVisible = useCallback((element, options = {}) => {
    if (!element) return;

    const {
      behavior = SCROLL_BEHAVIOR,
      block = 'nearest',
      inline = 'nearest',
    } = options;

    // Clear any pending scroll
    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current);
    }

    // Use requestAnimationFrame to ensure DOM has updated
    scrollTimeoutRef.current = requestAnimationFrame(() => {
      element.scrollIntoView({
        behavior,
        block,
        inline,
      });
    });
  }, []);

  /**
   * Check if element needs scrolling and scroll if needed
   */
  const checkAndScroll = useCallback((element, container) => {
    if (!element || !container) return;

    const distanceFromBottom = getDistanceFromBottom(element);
    const isNear = isNearBottom(element, SCROLL_THRESHOLD);

    if (isNear && distanceFromBottom < SCROLL_THRESHOLD) {
      scrollToKeepVisible(element, {
        behavior: SCROLL_BEHAVIOR,
        block: 'nearest',
      });
    }
  }, [scrollToKeepVisible]);

  /**
   * Scroll to specific position
   */
  const scrollToPosition = useCallback((container, scrollTop, behavior = SCROLL_BEHAVIOR) => {
    if (!container) return;

    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current);
    }

    scrollTimeoutRef.current = requestAnimationFrame(() => {
      container.scrollTo({
        top: scrollTop,
        behavior,
      });
    });
  }, []);

  /**
   * Scroll to element smoothly
   */
  const scrollToElement = useCallback((element, options = {}) => {
    scrollToKeepVisible(element, options);
  }, [scrollToKeepVisible]);

  return {
    scrollToKeepVisible,
    checkAndScroll,
    scrollToPosition,
    scrollToElement,
  };
}

