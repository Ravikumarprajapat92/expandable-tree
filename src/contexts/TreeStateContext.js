import React, { createContext, useContext, useReducer, useCallback } from 'react';

const TreeStateContext = createContext(null);

/**
 * Tree state reducer
 */
function treeReducer(state, action) {
  switch (action.type) {
    case 'TOGGLE_NODE': {
      const { nodeId } = action.payload;
      const newExpanded = new Set(state.expandedNodes);
      
      if (newExpanded.has(nodeId)) {
        newExpanded.delete(nodeId);
        // Clean up pagination state for collapsed node
        const newPagination = new Map(state.pagination);
        newPagination.delete(nodeId);
        return {
          ...state,
          expandedNodes: newExpanded,
          pagination: newPagination,
        };
      } else {
        newExpanded.add(nodeId);
        return {
          ...state,
          expandedNodes: newExpanded,
        };
      }
    }

    case 'EXPAND_NODE': {
      const { nodeId } = action.payload;
      const newExpanded = new Set(state.expandedNodes);
      newExpanded.add(nodeId);
      return {
        ...state,
        expandedNodes: newExpanded,
      };
    }

    case 'COLLAPSE_NODE': {
      const { nodeId } = action.payload;
      const newExpanded = new Set(state.expandedNodes);
      newExpanded.delete(nodeId);
      const newPagination = new Map(state.pagination);
      newPagination.delete(nodeId);
      return {
        ...state,
        expandedNodes: newExpanded,
        pagination: newPagination,
      };
    }

    case 'SET_PAGINATION': {
      const { nodeId, paginationState } = action.payload;
      const newPagination = new Map(state.pagination);
      newPagination.set(nodeId, paginationState);
      return {
        ...state,
        pagination: newPagination,
      };
    }

    case 'SET_SELECTED_NODE': {
      return {
        ...state,
        selectedNode: action.payload.nodeId,
      };
    }

    case 'SET_SCROLL_POSITION': {
      const { nodeId, scrollTop } = action.payload;
      const newScrollPositions = new Map(state.scrollPositions);
      newScrollPositions.set(nodeId, scrollTop);
      return {
        ...state,
        scrollPositions: newScrollPositions,
      };
    }

    default:
      return state;
  }
}

/**
 * TreeStateProvider component
 */
export function TreeStateProvider({ children }) {
  const [state, dispatch] = useReducer(treeReducer, {
    expandedNodes: new Set(),
    pagination: new Map(),
    selectedNode: null,
    scrollPositions: new Map(),
  });

  const toggleNode = useCallback((nodeId) => {
    dispatch({ type: 'TOGGLE_NODE', payload: { nodeId } });
  }, []);

  const expandNode = useCallback((nodeId) => {
    dispatch({ type: 'EXPAND_NODE', payload: { nodeId } });
  }, []);

  const collapseNode = useCallback((nodeId) => {
    dispatch({ type: 'COLLAPSE_NODE', payload: { nodeId } });
  }, []);

  const setPagination = useCallback((nodeId, paginationState) => {
    dispatch({ type: 'SET_PAGINATION', payload: { nodeId, paginationState } });
  }, []);

  const setSelectedNode = useCallback((nodeId) => {
    dispatch({ type: 'SET_SELECTED_NODE', payload: { nodeId } });
  }, []);

  const setScrollPosition = useCallback((nodeId, scrollTop) => {
    dispatch({ type: 'SET_SCROLL_POSITION', payload: { nodeId, scrollTop } });
  }, []);

  const value = {
    ...state,
    toggleNode,
    expandNode,
    collapseNode,
    setPagination,
    setSelectedNode,
    setScrollPosition,
  };

  return (
    <TreeStateContext.Provider value={value}>
      {children}
    </TreeStateContext.Provider>
  );
}

/**
 * Hook to use tree state context
 */
export function useTreeState() {
  const context = useContext(TreeStateContext);
  if (!context) {
    throw new Error('useTreeState must be used within TreeStateProvider');
  }
  return context;
}

