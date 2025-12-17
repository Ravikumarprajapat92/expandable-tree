import React, { useRef, useMemo } from 'react';
import { useTreeState } from '../../contexts/TreeStateContext';
import { usePagination } from './hooks/usePagination';
import { useAutoScroll } from './hooks/useAutoScroll';
import { NodePagination } from './NodePagination';
import { generateNodeId, buildNodePath } from '../../utils/dataHelpers';
import './VirtualizedTree.css';

/**
 * Recursive TreeNode component
 * Handles expansion, virtualization, and pagination for each node level
 */
export const TreeNode = React.memo(function TreeNode({
  node,
  parentPath = [],
  level = 0,
  onNodeClick,
  onNodeSelect,
}) {
  const {
    expandedNodes,
    selectedNode,
    toggleNode,
    setSelectedNode,
  } = useTreeState();

  const nodeRef = useRef(null);
  const { checkAndScroll } = useAutoScroll();

  // Build node path and ID
  const nodePath = useMemo(() => {
    return buildNodePath(parentPath, node.label || node.id);
  }, [parentPath, node.label, node.id]);

  const nodeId = useMemo(() => {
    return node.id || generateNodeId(nodePath);
  }, [node.id, nodePath]);

  const isExpanded = expandedNodes.has(nodeId);
  const isSelected = selectedNode === nodeId;

  // Get children for current page
  const totalChildren = node.totalChildren || (node.children?.length || 0);
  const hasChildren = totalChildren > 0;

  // Pagination for this node's children
  const pagination = usePagination(nodeId, totalChildren, 10);

  // Get paginated children items
  const childrenToRender = useMemo(() => {
    if (!isExpanded || !hasChildren) return [];
    
    // If children are already loaded in node.children, use those
    if (node.children && node.children.length > 0) {
      const startIndex = (pagination.currentPage - 1) * pagination.pageSize;
      const endIndex = startIndex + pagination.pageSize;
      return node.children.slice(startIndex, endIndex);
    }
    
    // Otherwise use paginated items (for async loaded data)
    return pagination.currentPageItems;
  }, [isExpanded, hasChildren, node.children, pagination.currentPage, pagination.pageSize, pagination.currentPageItems]);

  // Handle node click (toggle expansion)
  const handleNodeClick = (e) => {
    e.stopPropagation();
    
    if (hasChildren) {
      toggleNode(nodeId);
      
      // Auto-scroll if expanding near bottom
      if (!isExpanded && nodeRef.current) {
        setTimeout(() => {
          checkAndScroll(nodeRef.current, nodeRef.current.closest('.tree-container'));
        }, 100);
      }
    }
    
    if (onNodeClick) {
      onNodeClick(node, nodeId, nodePath);
    }
  };

  // Handle node select
  const handleNodeSelect = (e) => {
    e.stopPropagation();
    setSelectedNode(nodeId);
    
    if (onNodeSelect) {
      onNodeSelect(node, nodeId, nodePath);
    }
  };

  // Indent style based on level
  const indentStyle = {
    paddingLeft: `${level * 24}px`,
  };

  return (
    <div className="tree-node" data-node-id={nodeId} data-level={level}>
      <div
        ref={nodeRef}
        className={`tree-node-content ${isSelected ? 'selected' : ''} ${isExpanded ? 'expanded' : ''}`}
        style={indentStyle}
        onClick={handleNodeSelect}
      >
        <div className="tree-node-main">
          {hasChildren && (
            <button
              className="tree-node-toggle"
              onClick={handleNodeClick}
              aria-label={isExpanded ? 'Collapse' : 'Expand'}
              aria-expanded={isExpanded}
            >
              <span className="tree-node-icon">
                {isExpanded ? '▼' : '▶'}
              </span>
            </button>
          )}
          {!hasChildren && <span className="tree-node-spacer" />}
          
          <span className="tree-node-label">{node.label || node.id}</span>
          
          {node.metadata?.objectCount !== undefined && (
            <span className="tree-node-badge">
              {node.metadata.objectCount.toLocaleString()}
            </span>
          )}
        </div>
      </div>

      {isExpanded && hasChildren && (
        <div className="tree-node-children">
          {/* Pagination controls */}
          {totalChildren > pagination.pageSize && (
            <NodePagination
              currentPage={pagination.currentPage}
              totalPages={pagination.totalPages}
              totalItems={totalChildren}
              pageSize={pagination.pageSize}
              onFirst={pagination.goToFirst}
              onPrevious={pagination.goToPrevious}
              onNext={pagination.goToNext}
              onLast={pagination.goToLast}
              disabled={pagination.loading}
            />
          )}

          {/* Children list */}
          <div className="tree-node-children-list">
            {childrenToRender.map((childNode, index) => {
              const childId = childNode.id || `child-${index}`;
              
              return (
                <TreeNode
                  key={childId}
                  node={childNode}
                  parentPath={nodePath}
                  level={level + 1}
                  onNodeClick={onNodeClick}
                  onNodeSelect={onNodeSelect}
                />
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}, (prevProps, nextProps) => {
  // Custom comparison for React.memo
  return (
    prevProps.node.id === nextProps.node.id &&
    prevProps.node.label === nextProps.node.label &&
    prevProps.level === nextProps.level &&
    JSON.stringify(prevProps.node.children) === JSON.stringify(nextProps.node.children)
  );
});

