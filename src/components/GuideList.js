import React from 'react';
import '../styles/GuideList.css';

function GuideList({ guides, selectedGuide, onSelectGuide, onDelete, isAuthenticated }) {
  return (
    <div className="guide-list">
      <h3>攻略列表</h3>
      <div className="guides-container">
        {guides.length === 0 ? (
          <p className="empty-message">沒有符合條件的攻略</p>
        ) : (
          guides.map(guide => (
            <div
              key={guide.id}
              className={`guide-item ${selectedGuide?.id === guide.id ? 'active' : ''}`}
            >
              <div 
                className="guide-content"
                onClick={() => onSelectGuide(guide)}
              >
                <h4>{guide.title}</h4>
                <div className="guide-tags">
                  {guide.tags.map(tag => (
                    <span key={tag} className="guide-tag">{tag}</span>
                  ))}
                </div>
              </div>
              {isAuthenticated && (
                <button 
                  className="delete-icon"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete(guide.id);
                  }}
                  title="刪除"
                >
                  🗑️
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default GuideList;
