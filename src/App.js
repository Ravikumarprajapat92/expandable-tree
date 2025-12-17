import React, { useState } from 'react';
import { TreeStateProvider } from './contexts/TreeStateContext';
import { ViewportProvider } from './contexts/ViewportContext';
import { TwoPanelLayout } from './components/Layout/TwoPanelLayout';
import { generateMockTreeData } from './data/mockData';
import './App.css';

function App() {
  const [treeData] = useState(() => generateMockTreeData());
  const [selectedNodeData, setSelectedNodeData] = useState(null);

  const handleNodeClick = (node, nodeId, path) => {
    console.log('Node clicked:', nodeId, path);
  };

  const handleNodeSelect = (node, nodeId, path) => {
    console.log('Node selected:', nodeId, path);
    // Set selected node data for details panel
    setSelectedNodeData({
      title: node.label || nodeId,
      tag: path[0] || 'Node',
      standardizedName: node.metadata?.standardizedName || node.label,
      machineName: node.metadata?.machineName || nodeId.toLowerCase().replace(/\//g, '_'),
      sections: node.metadata?.sections || [],
    });
  };

  return (
    <TreeStateProvider>
      <ViewportProvider>
        <div className="App">
          <TwoPanelLayout
            treeData={treeData}
            onNodeClick={handleNodeClick}
            onNodeSelect={handleNodeSelect}
            selectedNodeData={selectedNodeData}
          />
        </div>
      </ViewportProvider>
    </TreeStateProvider>
  );
}

export default App;
