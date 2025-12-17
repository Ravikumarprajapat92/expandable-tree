import React, { useState, useEffect, useRef } from 'react';
import { throttle } from '../../utils/viewport';
import './VirtualizedTree.css';

/**
 * ConnectorLines component
 * Renders SVG lines connecting parent nodes to their children
 */
export function ConnectorLines({ containerRef }) {
  const [paths, setPaths] = useState([]);
  const svgRef = useRef(null);

  useEffect(() => {
    if (!containerRef?.current) return;

    const updatePaths = throttle(() => {
      const container = containerRef.current;
      if (!container) return;

      const newPaths = [];
      const nodes = container.querySelectorAll('.tree-node[data-level]');

      nodes.forEach((node) => {
        const level = parseInt(node.dataset.level || '0', 10);
        const nodeContent = node.querySelector('.tree-node-content');
        const childrenContainer = node.querySelector('.tree-node-children');
        
        if (!nodeContent || !childrenContainer) return;

        const nodeRect = nodeContent.getBoundingClientRect();
        const containerRect = container.getBoundingClientRect();
        const childrenRect = childrenContainer.getBoundingClientRect();

        // Calculate relative positions
        const nodeX = nodeRect.left - containerRect.left + nodeRect.width / 2;
        const nodeY = nodeRect.top - containerRect.top + nodeRect.height / 2;
        const childrenY = childrenRect.top - containerRect.top;

        // Vertical line from node to children area
        const verticalLine = {
          x1: nodeX,
          y1: nodeY,
          x2: nodeX,
          y2: childrenY,
        };

        // Horizontal connector line
        const horizontalLine = {
          x1: nodeX,
          y1: childrenY,
          x2: childrenRect.left - containerRect.left + 20, // Offset for child nodes
          y2: childrenY,
        };

        newPaths.push({
          id: `connector-${node.dataset.nodeId}`,
          vertical: verticalLine,
          horizontal: horizontalLine,
          level,
        });
      });

      setPaths(newPaths);
    }, 16); // ~60fps

    // Initial calculation
    updatePaths();

    // Update on scroll and resize
    const container = containerRef.current;
    container.addEventListener('scroll', updatePaths);
    window.addEventListener('resize', updatePaths);

    // Use MutationObserver to detect DOM changes (expand/collapse)
    const observer = new MutationObserver(updatePaths);
    observer.observe(container, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['class'],
    });

    return () => {
      container.removeEventListener('scroll', updatePaths);
      window.removeEventListener('resize', updatePaths);
      observer.disconnect();
    };
  }, [containerRef]);

  if (!containerRef?.current) return null;

  const containerRect = containerRef.current.getBoundingClientRect();

  return (
    <svg
      ref={svgRef}
      className="connector-lines"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: containerRect.width,
        height: containerRect.height,
        pointerEvents: 'none',
        zIndex: 0,
      }}
    >
      <defs>
        <marker
          id="arrowhead"
          markerWidth="10"
          markerHeight="10"
          refX="9"
          refY="3"
          orient="auto"
        >
          <polygon points="0 0, 10 3, 0 6" fill="var(--tree-connector-color)" />
        </marker>
      </defs>
      {paths.map((path) => (
        <g key={path.id}>
          {/* Vertical line */}
          <line
            x1={path.vertical.x1}
            y1={path.vertical.y1}
            x2={path.vertical.x2}
            y2={path.vertical.y2}
            stroke="var(--tree-connector-color)"
            strokeWidth="var(--tree-connector-width)"
            strokeDasharray={path.level > 0 ? '2,2' : '0'}
          />
          {/* Horizontal connector */}
          <line
            x1={path.horizontal.x1}
            y1={path.horizontal.y1}
            x2={path.horizontal.x2}
            y2={path.horizontal.y2}
            stroke="var(--tree-connector-color)"
            strokeWidth="var(--tree-connector-width)"
          />
        </g>
      ))}
    </svg>
  );
}

