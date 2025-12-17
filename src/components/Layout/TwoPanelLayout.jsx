import React, { memo, useCallback } from 'react';
import { VirtualizedTree } from '../VirtualizedTree/VirtualizedTree';
import { DetailsPanel } from '../DetailsPanel/DetailsPanel';
import { Breadcrumb } from './Breadcrumb';
import './TwoPanelLayout.css';

/**
 * TwoPanelLayout component
 * Main layout with tree on left and details on right
 */
export const TwoPanelLayout = memo(function TwoPanelLayout({ treeData, onNodeClick, onNodeSelect, selectedNodeData }) {
  const [breadcrumbPath, setBreadcrumbPath] = React.useState([]);

  const handleNodeSelect = useCallback((node, nodeId, path) => {
    setBreadcrumbPath(path);
    if (onNodeSelect) {
      onNodeSelect(node, nodeId, path);
    }
  }, [onNodeSelect]);

  return (
    <div className="two-panel-layout">
      <div className="two-panel-left">
        <div className="panel-header">
          <h1 className="panel-title">User Profiles</h1>
          <div className="panel-stats">
            <span className="stat-item">1,243,856 Objects</span>
            <span className="stat-item">1.191 GB (1,857,573,355 Bytes)</span>
          </div>
          <p className="panel-description">
            Standardizes and defines terminology related to hydrocarbon well domain.
            There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some.
          </p>
          <div className="panel-explorer-stats">
            <span className="explorer-stat">8,857 Objects</span>
            <span className="explorer-stat">3 Tree Depth</span>
            <span className="explorer-stat">200 Fields</span>
            <span className="explorer-stat">1.191 GB</span>
          </div>
          {breadcrumbPath.length > 0 && (
            <Breadcrumb path={breadcrumbPath} />
          )}
        </div>
        <div className="panel-content">
          <VirtualizedTree
            data={treeData}
            onNodeClick={onNodeClick}
            onNodeSelect={handleNodeSelect}
          />
        </div>
      </div>
      <div className="two-panel-right">
        <DetailsPanel nodeData={selectedNodeData} />
      </div>
    </div>
  );
});

