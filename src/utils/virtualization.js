/**
 * Virtualization calculation utilities
 * Provides functions for calculating visible ranges and positions
 */

/**
 * Binary search to find the index where cumulative height exceeds scroll position
 */
export function findStartIndex(cumulativeHeights, scrollTop, buffer = 0) {
  let start = 0;
  let end = cumulativeHeights.length - 1;
  let index = 0;

  while (start <= end) {
    const mid = Math.floor((start + end) / 2);
    if (cumulativeHeights[mid] <= scrollTop) {
      index = mid;
      start = mid + 1;
    } else {
      end = mid - 1;
    }
  }

  return Math.max(0, index - buffer);
}

/**
 * Find end index based on viewport height
 */
export function findEndIndex(
  cumulativeHeights,
  startIndex,
  viewportHeight,
  buffer = 0
) {
  const startHeight = cumulativeHeights[startIndex] || 0;
  const targetHeight = startHeight + viewportHeight;

  let start = startIndex;
  let end = cumulativeHeights.length - 1;
  let index = startIndex;

  while (start <= end) {
    const mid = Math.floor((start + end) / 2);
    if (cumulativeHeights[mid] <= targetHeight) {
      index = mid;
      start = mid + 1;
    } else {
      end = mid - 1;
    }
  }

  return Math.min(cumulativeHeights.length - 1, index + buffer);
}

/**
 * Calculate cumulative heights array from item heights
 */
export function calculateCumulativeHeights(itemHeights, defaultHeight = 32) {
  const cumulative = [0];
  let total = 0;

  for (let i = 0; i < itemHeights.length; i++) {
    const height = itemHeights[i] || defaultHeight;
    total += height;
    cumulative.push(total);
  }

  return cumulative;
}

/**
 * Calculate visible range for virtualization
 */
export function calculateVisibleRange({
  itemHeights,
  scrollTop,
  viewportHeight,
  defaultHeight = 32,
  buffer = 5,
}) {
  const cumulativeHeights = calculateCumulativeHeights(itemHeights, defaultHeight);
  const startIndex = findStartIndex(cumulativeHeights, scrollTop, buffer);
  const endIndex = findEndIndex(cumulativeHeights, startIndex, viewportHeight, buffer);

  return {
    startIndex,
    endIndex,
    totalHeight: cumulativeHeights[cumulativeHeights.length - 1] || 0,
    cumulativeHeights,
  };
}

/**
 * Calculate offset for positioning virtualized items
 */
export function calculateOffset(cumulativeHeights, startIndex) {
  return cumulativeHeights[startIndex] || 0;
}

