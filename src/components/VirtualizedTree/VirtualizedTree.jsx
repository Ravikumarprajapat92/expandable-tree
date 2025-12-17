import React, { useRef, memo } from 'react';
import { TreeNode } from './TreeNode';
import { ConnectorLines } from './ConnectorLines';
import './VirtualizedTree.css';

/**
 * Main VirtualizedTree component
 * Renders a hierarchical tree with virtualization, pagination, and connecting lines
 */
export const VirtualizedTree = memo(function VirtualizedTree({
  data,
  onNodeClick,
  onNodeSelect,
  className = '',
}) {
  const treeContainerRef = useRef(null);

  if (!data || !Array.isArray(data)) {
    return <div className="tree-empty">No data available</div>;
  }

  return (
    <div className={`virtualized-tree ${className}`} ref={treeContainerRef}>
      <div className="tree-container">
        {data.map((node) => (
          <TreeNode
            key={node.id || node.label}
            node={node}
            parentPath={[]}
            level={0}
            onNodeClick={onNodeClick}
            onNodeSelect={onNodeSelect}
          />
        ))}
      </div>
      <ConnectorLines containerRef={treeContainerRef} />
    </div>
  );
});

