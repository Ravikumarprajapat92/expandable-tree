import React from 'react';
import './TwoPanelLayout.css';

/**
 * Breadcrumb component
 * Displays navigation path for current node
 */
export function Breadcrumb({ path, onPathClick }) {
  if (!path || path.length === 0) return null;

  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      <ol className="breadcrumb-list">
        {path.map((segment, index) => (
          <li key={index} className="breadcrumb-item">
            {index > 0 && <span className="breadcrumb-separator"> &gt; </span>}
            <button
              className="breadcrumb-link"
              onClick={() => onPathClick && onPathClick(path.slice(0, index + 1))}
              disabled={index === path.length - 1}
            >
              {segment}
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
}

