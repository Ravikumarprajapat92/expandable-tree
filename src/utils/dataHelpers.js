/**
 * Data transformation and helper utilities
 */

/**
 * Generate a unique node ID from path
 */
export function generateNodeId(path) {
  return path.join('/');
}

/**
 * Build node path from parent path and current label
 */
export function buildNodePath(parentPath, label) {
  return [...parentPath, label];
}

/**
 * Parse node path string into array
 */
export function parseNodePath(pathString) {
  return pathString.split('/').filter(Boolean);
}

/**
 * Get node depth from path
 */
export function getNodeDepth(path) {
  return Array.isArray(path) ? path.length : parseNodePath(path).length;
}

/**
 * Check if node has children
 */
export function hasChildren(node) {
  return node?.children && node.children.length > 0;
}

/**
 * Check if node is expanded
 */
export function isNodeExpanded(nodeId, expandedNodes) {
  return expandedNodes.has(nodeId);
}

/**
 * Format number with commas
 */
export function formatNumber(num) {
  return num.toLocaleString('en-US');
}

/**
 * Format bytes to human-readable size
 */
export function formatBytes(bytes) {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
}

/**
 * Create breadcrumb path from node path
 */
export function createBreadcrumb(path) {
  if (typeof path === 'string') {
    return parseNodePath(path);
  }
  return path;
}

/**
 * Flatten tree structure for easier traversal
 */
export function flattenTree(nodes, parentPath = []) {
  const result = [];
  
  nodes.forEach((node) => {
    const path = buildNodePath(parentPath, node.label || node.id);
    result.push({
      ...node,
      path,
      id: node.id || generateNodeId(path),
    });
    
    if (node.children && node.children.length > 0) {
      result.push(...flattenTree(node.children, path));
    }
  });
  
  return result;
}

/**
 * Find node by path in tree
 */
export function findNodeByPath(nodes, targetPath, currentPath = []) {
  for (const node of nodes) {
    const path = buildNodePath(currentPath, node.label || node.id);
    
    if (path.join('/') === targetPath.join('/')) {
      return node;
    }
    
    if (node.children && node.children.length > 0) {
      const found = findNodeByPath(node.children, targetPath, path);
      if (found) return found;
    }
  }
  
  return null;
}

