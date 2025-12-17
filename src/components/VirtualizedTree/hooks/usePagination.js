import { useState, useEffect, useCallback, useMemo } from 'react';
import { useTreeState } from '../../../contexts/TreeStateContext';

const DEFAULT_PAGE_SIZE = 10;
const PREFETCH_THRESHOLD = 0.8; // Prefetch when 80% scrolled

/**
 * LRU Cache implementation for paginated data
 */
class LRUCache {
  constructor(maxSize = 50) {
    this.maxSize = maxSize;
    this.cache = new Map();
  }

  get(key) {
    if (!this.cache.has(key)) return null;
    const value = this.cache.get(key);
    // Move to end (most recently used)
    this.cache.delete(key);
    this.cache.set(key, value);
    return value;
  }

  set(key, value) {
    if (this.cache.has(key)) {
      this.cache.delete(key);
    } else if (this.cache.size >= this.maxSize) {
      // Remove least recently used (first item)
      const firstKey = this.cache.keys().next().value;
      this.cache.delete(firstKey);
    }
    this.cache.set(key, value);
  }

  delete(key) {
    this.cache.delete(key);
  }

  clear() {
    this.cache.clear();
  }
}

// Global cache instance
const dataCache = new LRUCache(50);

/**
 * Hook for managing pagination state per node
 */
export function usePagination(nodeId, totalItems, pageSize = DEFAULT_PAGE_SIZE) {
  const { pagination, setPagination } = useTreeState();
  const [loading, setLoading] = useState(false);

  // Get or initialize pagination state
  const paginationState = pagination.get(nodeId) || {
    currentPage: 1,
    pageSize,
    totalItems,
    loadedPages: new Set([1]),
    items: new Map(),
  };

  const totalPages = useMemo(() => {
    return Math.ceil(totalItems / pageSize);
  }, [totalItems, pageSize]);

  // Load page data (mock implementation - replace with actual data fetching)
  const loadPage = useCallback(async (pageNumber) => {
    const cacheKey = `${nodeId}-page-${pageNumber}`;
    const cached = dataCache.get(cacheKey);
    
    if (cached) {
      return cached;
    }

    setLoading(true);
    
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        const startIndex = (pageNumber - 1) * pageSize;
        const endIndex = Math.min(startIndex + pageSize, totalItems);
        const items = Array.from({ length: endIndex - startIndex }, (_, i) => ({
          id: `${nodeId}-item-${startIndex + i}`,
          index: startIndex + i,
        }));
        
        dataCache.set(cacheKey, items);
        setLoading(false);
        resolve(items);
      }, 100);
    });
  }, [nodeId, pageSize, totalItems]);

  // Get current page items
  const currentPageItems = useMemo(() => {
    const items = paginationState.items.get(paginationState.currentPage);
    return items || [];
  }, [paginationState]);

  // Navigate to page
  const goToPage = useCallback(async (pageNumber) => {
    if (pageNumber < 1 || pageNumber > totalPages) return;
    
    const newState = {
      ...paginationState,
      currentPage: pageNumber,
    };

    // Load page if not already loaded
    if (!paginationState.loadedPages.has(pageNumber)) {
      const items = await loadPage(pageNumber);
      newState.loadedPages = new Set([...paginationState.loadedPages, pageNumber]);
      newState.items = new Map(paginationState.items);
      newState.items.set(pageNumber, items);
    }

    setPagination(nodeId, newState);
  }, [nodeId, paginationState, totalPages, loadPage, setPagination]);

  // Prefetch next page if approaching end
  const checkPrefetch = useCallback(async (scrollRatio) => {
    if (scrollRatio >= PREFETCH_THRESHOLD && paginationState.currentPage < totalPages) {
      const nextPage = paginationState.currentPage + 1;
      if (!paginationState.loadedPages.has(nextPage)) {
        await loadPage(nextPage);
        const newState = {
          ...paginationState,
          loadedPages: new Set([...paginationState.loadedPages, nextPage]),
        };
        const items = await loadPage(nextPage);
        newState.items = new Map(paginationState.items);
        newState.items.set(nextPage, items);
        setPagination(nodeId, newState);
      }
    }
  }, [nodeId, paginationState, totalPages, loadPage, setPagination]);

  // Navigation helpers
  const goToFirst = useCallback(() => goToPage(1), [goToPage]);
  const goToPrevious = useCallback(() => goToPage(paginationState.currentPage - 1), [goToPage, paginationState.currentPage]);
  const goToNext = useCallback(() => goToPage(paginationState.currentPage + 1), [goToPage, paginationState.currentPage]);
  const goToLast = useCallback(() => goToPage(totalPages), [goToPage, totalPages]);

  // Initialize: load first page if not loaded
  useEffect(() => {
    if (paginationState.loadedPages.size === 0) {
      loadPage(1).then((items) => {
        const newState = {
          ...paginationState,
          loadedPages: new Set([1]),
          items: new Map([[1, items]]),
        };
        setPagination(nodeId, newState);
      });
    }
  }, [nodeId]); // eslint-disable-line react-hooks/exhaustive-deps

  return {
    currentPage: paginationState.currentPage,
    totalPages,
    pageSize,
    totalItems,
    currentPageItems,
    loading,
    goToPage,
    goToFirst,
    goToPrevious,
    goToNext,
    goToLast,
    checkPrefetch,
    hasNextPage: paginationState.currentPage < totalPages,
    hasPreviousPage: paginationState.currentPage > 1,
  };
}

