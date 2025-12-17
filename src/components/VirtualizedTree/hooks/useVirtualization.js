import { useState, useEffect, useMemo, useRef } from 'react';
import { calculateVisibleRange } from '../../../utils/virtualization';
import { throttle } from '../../../utils/viewport';

const DEFAULT_ITEM_HEIGHT = 32;
const BUFFER_SIZE = 5; // Number of items to render outside viewport

/**
 * Hook for virtualizing a list of items
 */
export function useVirtualization({
  items,
  containerRef,
  itemHeight = DEFAULT_ITEM_HEIGHT,
  buffer = BUFFER_SIZE,
}) {
  const [scrollTop, setScrollTop] = useState(0);
  const [containerHeight, setContainerHeight] = useState(0);
  const [itemHeights, setItemHeights] = useState(new Map());
  const itemRefs = useRef(new Map());

  // Measure container height
  useEffect(() => {
    if (!containerRef?.current) return;

    const updateHeight = () => {
      const height = containerRef.current.clientHeight;
      setContainerHeight(height);
    };

    updateHeight();
    const resizeObserver = new ResizeObserver(throttle(updateHeight, 16));
    resizeObserver.observe(containerRef.current);

    return () => {
      resizeObserver.disconnect();
    };
  }, [containerRef]);

  // Handle scroll events
  useEffect(() => {
    if (!containerRef?.current) return;

    const handleScroll = throttle(() => {
      setScrollTop(containerRef.current.scrollTop);
    }, 16);

    containerRef.current.addEventListener('scroll', handleScroll);
    return () => {
      containerRef.current?.removeEventListener('scroll', handleScroll);
    };
  }, [containerRef]);

  // Measure item heights using ResizeObserver
  useEffect(() => {
    if (itemRefs.current.size === 0) return;

    const resizeObserver = new ResizeObserver((entries) => {
      setItemHeights((prev) => {
        const newHeights = new Map(prev);
        entries.forEach((entry) => {
          const itemId = entry.target.dataset.itemId;
          if (itemId) {
            newHeights.set(itemId, entry.contentRect.height);
          }
        });
        return newHeights;
      });
    });

    itemRefs.current.forEach((ref) => {
      if (ref?.current) {
        resizeObserver.observe(ref.current);
      }
    });

    return () => {
      resizeObserver.disconnect();
    };
  }, [items]);

  // Calculate visible range
  const visibleRange = useMemo(() => {
    if (items.length === 0 || containerHeight === 0) {
      return {
        startIndex: 0,
        endIndex: 0,
        totalHeight: 0,
        offset: 0,
      };
    }

    // Build array of heights (use measured heights or default)
    const heights = items.map((item, index) => {
      const itemId = item.id || `item-${index}`;
      return itemHeights.get(itemId) || itemHeight;
    });

    const range = calculateVisibleRange({
      itemHeights: heights,
      scrollTop,
      viewportHeight: containerHeight,
      defaultHeight: itemHeight,
      buffer,
    });

    return {
      ...range,
      offset: range.cumulativeHeights[range.startIndex] || 0,
    };
  }, [items, scrollTop, containerHeight, itemHeights, itemHeight, buffer]);

  // Get visible items
  const visibleItems = useMemo(() => {
    return items.slice(visibleRange.startIndex, visibleRange.endIndex + 1);
  }, [items, visibleRange.startIndex, visibleRange.endIndex]);

  // Register item ref
  const registerItemRef = useCallback((itemId, ref) => {
    if (ref) {
      itemRefs.current.set(itemId, { current: ref });
    } else {
      itemRefs.current.delete(itemId);
    }
  }, []);

  return {
    visibleItems,
    startIndex: visibleRange.startIndex,
    endIndex: visibleRange.endIndex,
    totalHeight: visibleRange.totalHeight,
    offset: visibleRange.offset,
    registerItemRef,
  };
}

