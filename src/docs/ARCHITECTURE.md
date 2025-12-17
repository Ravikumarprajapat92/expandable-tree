# VirtualizedTree Component Architecture

## Overview

The VirtualizedTree component is a production-ready React component that renders hierarchical tree structures with advanced features including virtualization, pagination, auto-scrolling, and connecting lines.

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────┐
│                    App Component                        │
│  ┌──────────────────────────────────────────────────┐  │
│  │         TreeStateProvider (Context)               │  │
│  │  ┌────────────────────────────────────────────┐   │  │
│  │  │      ViewportProvider (Context)           │   │  │
│  │  │  ┌────────────────────────────────────┐  │   │  │
│  │  │  │    TwoPanelLayout                   │  │   │  │
│  │  │  │  ┌──────────────┐  ┌─────────────┐│  │   │  │
│  │  │  │  │VirtualizedTree│  │DetailsPanel ││  │   │  │
│  │  │  │  │              │  │             ││  │   │  │
│  │  │  │  │ ┌──────────┐ │  │             ││  │   │  │
│  │  │  │  │ │ TreeNode │ │  │             ││  │   │  │
│  │  │  │  │ │ (recursive)│ │  │             ││  │   │  │
│  │  │  │  │ └──────────┘ │  │             ││  │   │  │
│  │  │  │  │              │  │             ││  │   │  │
│  │  │  │  │ ConnectorLines│ │             ││  │   │  │
│  │  │  │  └──────────────┘  └─────────────┘│  │   │  │
│  │  │  └────────────────────────────────────┘  │   │  │
│  │  └──────────────────────────────────────────┘   │  │
│  └──────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

## Component Hierarchy

### Core Components

1. **VirtualizedTree** (`src/components/VirtualizedTree/VirtualizedTree.jsx`)
   - Main entry point
   - Renders root nodes
   - Manages container ref for connector lines

2. **TreeNode** (`src/components/VirtualizedTree/TreeNode.jsx`)
   - Recursive component for tree nodes
   - Handles expansion/collapse
   - Integrates pagination and auto-scroll
   - Renders children recursively

3. **NodePagination** (`src/components/VirtualizedTree/NodePagination.jsx`)
   - Pagination controls UI
   - First/Previous/Next/Last buttons
   - Displays page information

4. **ConnectorLines** (`src/components/VirtualizedTree/ConnectorLines.jsx`)
   - SVG overlay for connecting lines
   - Updates dynamically on expand/collapse
   - Uses MutationObserver for DOM changes

### Layout Components

5. **TwoPanelLayout** (`src/components/Layout/TwoPanelLayout.jsx`)
   - Main layout with tree and details panels
   - Manages breadcrumb state
   - Handles node selection

6. **Breadcrumb** (`src/components/Layout/Breadcrumb.jsx`)
   - Navigation breadcrumb component
   - Displays current path

7. **DetailsPanel** (`src/components/DetailsPanel/DetailsPanel.jsx`)
   - Right panel for node details
   - Displays metadata and properties

## Custom Hooks

### State Management Hooks

1. **useTreeState** (`src/contexts/TreeStateContext.js`)
   - Provides tree state (expanded nodes, pagination, selection)
   - Actions: toggleNode, expandNode, collapseNode, setPagination, setSelectedNode

2. **useViewport** (`src/contexts/ViewportContext.js`)
   - Tracks viewport dimensions
   - Updates on resize

### Feature Hooks

3. **usePagination** (`src/components/VirtualizedTree/hooks/usePagination.js`)
   - Manages pagination state per node
   - LRU cache for loaded pages
   - Background prefetching

4. **useVirtualization** (`src/components/VirtualizedTree/hooks/useVirtualization.js`)
   - Calculates visible item range
   - Dynamic height measurement
   - Binary search for efficiency

5. **useAutoScroll** (`src/components/VirtualizedTree/hooks/useAutoScroll.js`)
   - Auto-scroll on node expansion
   - Smooth animations
   - Viewport-aware scrolling

6. **useViewport** (`src/components/VirtualizedTree/hooks/useViewport.js`)
   - Container-specific viewport tracking
   - ResizeObserver integration

7. **useResizeObserver** (`src/hooks/useResizeObserver.js`)
   - Generic ResizeObserver wrapper
   - Reusable across components

## State Management

### TreeState Structure

```javascript
{
  expandedNodes: Set<string>,           // Node IDs that are expanded
  pagination: Map<string, PaginationState>, // Per-node pagination
  selectedNode: string | null,           // Currently selected node ID
  scrollPositions: Map<string, number>  // Per-node scroll positions
}
```

### PaginationState Structure

```javascript
{
  currentPage: number,
  pageSize: number,
  totalItems: number,
  loadedPages: Set<number>,
  items: Map<number, Array>  // pageNumber -> items
}
```

## Data Flow

1. **Initialization:**
   - App provides tree data
   - TreeStateProvider initializes state
   - ViewportProvider tracks dimensions

2. **Node Expansion:**
   - User clicks expand button
   - toggleNode action dispatched
   - TreeNode re-renders with children
   - Pagination loads first page
   - Auto-scroll checks position

3. **Pagination:**
   - User navigates pages
   - goToPage action dispatched
   - Page data loaded (or retrieved from cache)
   - TreeNode re-renders with new page

4. **Node Selection:**
   - User clicks node
   - setSelectedNode action dispatched
   - DetailsPanel updates with node data
   - Breadcrumb updates

## Performance Optimizations

1. **React.memo** on TreeNode with custom comparison
2. **useMemo** for expensive calculations (paths, pagination)
3. **useCallback** for event handlers
4. **LRU Cache** for paginated data
5. **Throttled/Debounced** scroll and resize handlers
6. **Binary Search** for virtualization calculations

## Virtualization Strategy

- **Per-Node Pagination:** Limits children to 10 items per page
- **Browser Native Scrolling:** Uses browser's native scroll for tree container
- **Future Enhancement:** Tree-level virtualization for very large datasets

## Connector Lines Algorithm

1. Query all expanded nodes with children
2. Calculate node and children container positions
3. Draw vertical line from node to children area
4. Draw horizontal connector line
5. Update on scroll, resize, and DOM mutations

## Responsive Design

- **Breakpoints:** 1920px, 2048px, 2560px, 3840px, 4096px
- **Fluid Typography:** CSS clamp() functions
- **Responsive Spacing:** CSS custom properties with multipliers
- **Container Queries:** Component-level responsiveness

## Accessibility

- ARIA labels on interactive elements
- Keyboard navigation support
- Focus management
- Screen reader friendly

## Testing Strategy

1. **Unit Tests:** Individual hooks and utilities
2. **Integration Tests:** Component interactions
3. **Visual Regression:** Pixel-perfect verification
4. **Performance Tests:** Large dataset handling
5. **Accessibility Tests:** WCAG compliance

## Future Enhancements

1. Tree-level virtualization for 10,000+ nodes
2. TypeScript migration
3. Virtual scrolling for paginated lists
4. Advanced filtering and search
5. Drag-and-drop reordering
6. Export/import functionality

