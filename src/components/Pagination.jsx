import React from 'react';

export default function Pagination({ page, totalPages, onChange }) {
  if (!totalPages || totalPages === 0) {
    return null; // hide pagination when no pages
  }

  return (
    <div className="pagination">
      <button 
        onClick={() => onChange(page - 1)} 
        disabled={page <= 1}
      >
        Prev
      </button>

      <span>
        Page {page} of {totalPages}
      </span>

      <button 
        onClick={() => onChange(page + 1)} 
        disabled={page >= totalPages}
      >
        Next
      </button>
    </div>
  );
}
