import React from 'react';
import '../styles/TagFilter.css';

function TagFilter({ tags, selectedTags, onTagChange }) {
  const handleTagToggle = (tag) => {
    if (selectedTags.includes(tag)) {
      onTagChange(selectedTags.filter(t => t !== tag));
    } else {
      onTagChange([...selectedTags, tag]);
    }
  };

  return (
    <div className="tag-filter">
      <h3>篩選標籤</h3>
      <div className="tags-container">
        {tags.map(tag => (
          <button
            key={tag}
            className={`tag-button ${selectedTags.includes(tag) ? 'active' : ''}`}
            onClick={() => handleTagToggle(tag)}
          >
            {tag}
          </button>
        ))}
      </div>
      {selectedTags.length > 0 && (
        <button
          className="clear-button"
          onClick={() => onTagChange([])}
        >
          清空篩選
        </button>
      )}
    </div>
  );
}

export default TagFilter;
