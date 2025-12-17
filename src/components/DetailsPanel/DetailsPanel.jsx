import React, { memo } from 'react';
import { useTreeState } from '../../contexts/TreeStateContext';
import './DetailsPanel.css';

/**
 * DetailsPanel component
 * Displays detailed information about the selected node
 */
export const DetailsPanel = memo(function DetailsPanel({ nodeData }) {
  const { selectedNode } = useTreeState();

  if (!nodeData && !selectedNode) {
    return (
      <div className="details-panel">
        <div className="details-panel-empty">
          <p>Select a node to view details</p>
        </div>
      </div>
    );
  }

  // Mock data structure based on reference design
  const details = nodeData || {
    title: 'Well API Unique Well Identifier',
    tag: 'Well',
    standardizedName: 'Hydrocarbon Well American Petroleum Institute Unique Well Identifier',
    machineName: 'well_api_unique_well_id',
    sections: [
      {
        title: 'Domain Value Type',
        items: [
          { label: '01 Data Type', value: 'Number Special String' },
          { label: '02 Statistical Variable Type', value: 'Categorical' },
          { label: '03 Is An Array', value: 'FALSE' },
        ],
      },
      {
        title: 'Domain Object Identity',
        items: [
          { label: '01 Object Identifier Type', value: 'Object Real ID' },
          { label: '02 Reference Identifier Type', value: 'Not A Reference Identifier' },
          { label: '03 Reference Thing RefURID', value: 'Not Applicable' },
          { label: '04 Uniqueness Constraint Type', value: 'Unique' },
          { label: '05 Is Object Hash Compute Constituent', value: 'True' },
        ],
      },
      {
        title: 'Data Privacy Protection',
        items: [
          { label: '01 Sensitive Information Type', value: 'Not A Sensitive Information' },
          { label: '02 Security & Privacy Classification', value: 'Public' },
          { label: '03 Applicable Data Privacy Regulation', value: 'Not Applicable' },
        ],
      },
    ],
  };

  return (
    <div className="details-panel">
      <div className="details-panel-header">
        <h2 className="details-panel-title">{details.title}</h2>
        {details.tag && (
          <span className="details-panel-tag">{details.tag}</span>
        )}
      </div>

      <div className="details-panel-content">
        <div className="details-panel-section">
          <div className="details-panel-field">
            <span className="details-panel-label">Standardized Name:</span>
            <span className="details-panel-value">{details.standardizedName}</span>
          </div>
          <div className="details-panel-field">
            <span className="details-panel-label">Machine Name:</span>
            <span className="details-panel-value">{details.machineName}</span>
          </div>
        </div>

        {details.sections?.map((section, sectionIndex) => (
          <div key={sectionIndex} className="details-panel-section">
            <h3 className="details-panel-section-title">{section.title}</h3>
            {section.items?.map((item, itemIndex) => (
              <div key={itemIndex} className="details-panel-field">
                <span className="details-panel-item-number">
                  <span className="details-panel-dot"></span>
                  {item.label}
                </span>
                <span className="details-panel-value">{item.value}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
});

