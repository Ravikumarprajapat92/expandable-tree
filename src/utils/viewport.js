/**
 * Viewport utility functions
 * Provides helpers for viewport detection and calculations
 */

/**
 * Get current viewport dimensions
 */
export function getViewportDimensions() {
  return {
    width: window.innerWidth || document.documentElement.clientWidth,
    height: window.innerHeight || document.documentElement.clientHeight,
  };
}

/**
 * Check if element is in viewport
 */
export function isInViewport(element, threshold = 0) {
  if (!element) return false;

  const rect = element.getBoundingClientRect();
  const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
  const viewportWidth = window.innerWidth || document.documentElement.clientWidth;

  return (
    rect.top >= -threshold &&
    rect.left >= -threshold &&
    rect.bottom <= viewportHeight + threshold &&
    rect.right <= viewportWidth + threshold
  );
}

/**
 * Calculate distance from viewport bottom
 */
export function getDistanceFromBottom(element) {
  if (!element) return Infinity;

  const rect = element.getBoundingClientRect();
  const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
  
  return viewportHeight - rect.bottom;
}

/**
 * Calculate distance from viewport top
 */
export function getDistanceFromTop(element) {
  if (!element) return Infinity;

  const rect = element.getBoundingClientRect();
  
  return rect.top;
}

/**
 * Check if element is near bottom edge of viewport
 */
export function isNearBottom(element, threshold = 100) {
  const distance = getDistanceFromBottom(element);
  return distance >= 0 && distance <= threshold;
}

/**
 * Debounce function for resize events
 */
export function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/**
 * Throttle function for scroll events
 */
export function throttle(func, limit) {
  let inThrottle;
  return function executedFunction(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => {
        inThrottle = false;
      }, limit);
    }
  };
}

