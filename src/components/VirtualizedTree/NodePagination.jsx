import React from 'react';
import './VirtualizedTree.css';

/**
 * Pagination controls component for tree nodes
 * Displays First / Previous / Next / Last buttons and page info
 */
export function NodePagination({
  currentPage,
  totalPages,
  totalItems,
  pageSize,
  onFirst,
  onPrevious,
  onNext,
  onLast,
  disabled = false,
}) {
  const startItem = totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, totalItems);

  return (
    <div className="node-pagination">
      <div className="node-pagination-info">
        <span className="pagination-text">
          &lt;&lt;&lt; {startItem}-{endItem} &gt;&gt;&gt; of {totalItems.toLocaleString()} Objects
        </span>
        {disabled && <span className="pagination-loading">Loading...</span>}
      </div>
      <div className="node-pagination-controls">
        <button
          className="pagination-button"
          onClick={onFirst}
          disabled={disabled || currentPage === 1}
          aria-label="First page"
        >
          First
        </button>
        <button
          className="pagination-button"
          onClick={onPrevious}
          disabled={disabled || currentPage === 1}
          aria-label="Previous page"
        >
          Previous
        </button>
        <button
          className="pagination-button"
          onClick={onNext}
          disabled={disabled || currentPage >= totalPages}
          aria-label="Next page"
        >
          Next
        </button>
        <button
          className="pagination-button"
          onClick={onLast}
          disabled={disabled || currentPage >= totalPages}
          aria-label="Last page"
        >
          Last
        </button>
      </div>
    </div>
  );
}

