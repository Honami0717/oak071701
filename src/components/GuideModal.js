import React, { useState } from 'react';
import '../styles/GuideModal.css';

function GuideModal({ isOpen, onClose, onCreate, allTags }) {
  const [newGuide, setNewGuide] = useState({
    title: '',
    tags: [],
    content: [{ type: 'text', value: '' }]
  });
  const [newTag, setNewTag] = useState('');

  if (!isOpen) return null;

  const handleTitleChange = (e) => {
    setNewGuide({ ...newGuide, title: e.target.value });
  };

  const handleTagToggle = (tag) => {
    const newTags = newGuide.tags.includes(tag)
      ? newGuide.tags.filter(t => t !== tag)
      : [...newGuide.tags, tag];
    setNewGuide({ ...newGuide, tags: newTags });
  };

  const handleAddNewTag = () => {
    if (newTag.trim() && !newGuide.tags.includes(newTag)) {
      setNewGuide({ ...newGuide, tags: [...newGuide.tags, newTag] });
      setNewTag('');
    }
  };

  const handleCreate = () => {
    if (newGuide.title.trim()) {
      onCreate(newGuide);
      setNewGuide({ title: '', tags: [], content: [{ type: 'text', value: '' }] });
    } else {
      alert('請輸入攻略標題');
    }
  };

  const handleClose = () => {
    setNewGuide({ title: '', tags: [], content: [{ type: 'text', value: '' }] });
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <h2>新增攻略</h2>
          <button className="close-btn" onClick={handleClose}>✕</button>
        </div>

        <div className="modal-body">
          <div className="form-group">
            <label>攻略標題 *</label>
            <input
              type="text"
              value={newGuide.title}
              onChange={handleTitleChange}
              placeholder="輸入攻略標題"
              className="input-field"
            />
          </div>

          <div className="form-group">
            <label>選擇或添加標籤</label>
            <div className="tags-selector">
              {allTags.map(tag => (
                <button
                  key={tag}
                  className={`tag-btn ${newGuide.tags.includes(tag) ? 'selected' : ''}`}
                  onClick={() => handleTagToggle(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>
            <div className="new-tag">
              <input
                type="text"
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAddNewTag()}
                placeholder="新標籤名稱"
                className="input-field"
              />
              <button onClick={handleAddNewTag} className="add-btn">+</button>
            </div>
          </div>

          <div className="selected-tags">
            {newGuide.tags.map(tag => (
              <span key={tag} className="selected-tag">
                {tag}
                <button onClick={() => handleTagToggle(tag)}>×</button>
              </span>
            ))}
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn-cancel" onClick={handleClose}>取消</button>
          <button className="btn-create" onClick={handleCreate}>新增攻略</button>
        </div>
      </div>
    </div>
  );
}

export default GuideModal;
