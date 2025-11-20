import React, { useState, useEffect } from 'react';
import '../styles/GuideEditor.css';

function GuideEditor({ guide, isOpen, onClose, onSave, allTags }) {
  const [editedGuide, setEditedGuide] = useState(null);
  const [newTag, setNewTag] = useState('');

  useEffect(() => {
    if (guide) {
      setEditedGuide(JSON.parse(JSON.stringify(guide)));
    }
  }, [guide, isOpen]);

  if (!isOpen || !editedGuide) return null;

  const handleTitleChange = (e) => {
    setEditedGuide({ ...editedGuide, title: e.target.value });
  };

  const handleTagToggle = (tag) => {
    const newTags = editedGuide.tags.includes(tag)
      ? editedGuide.tags.filter(t => t !== tag)
      : [...editedGuide.tags, tag];
    setEditedGuide({ ...editedGuide, tags: newTags });
  };

  const handleAddNewTag = () => {
    if (newTag.trim() && !editedGuide.tags.includes(newTag)) {
      setEditedGuide({ ...editedGuide, tags: [...editedGuide.tags, newTag] });
      setNewTag('');
    }
  };

  const handleContentChange = (index, field, value) => {
    const newContent = [...editedGuide.content];
    newContent[index][field] = value;
    setEditedGuide({ ...editedGuide, content: newContent });
  };

  const handleAddContent = (type) => {
    const newItem = {
      type,
      value: type === 'table' 
        ? { headers: ['欄1', '欄2'], rows: [['', '']] }
        : type === 'list' 
        ? ['']
        : '',
      title: ''
    };
    setEditedGuide({ 
      ...editedGuide, 
      content: [...editedGuide.content, newItem] 
    });
  };

  const handleRemoveContent = (index) => {
    setEditedGuide({
      ...editedGuide,
      content: editedGuide.content.filter((_, i) => i !== index)
    });
  };

  const handleFileUpload = (index, event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        handleContentChange(index, 'value', e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const renderContentEditor = (item, index) => {
    switch (item.type) {
      case 'text':
      case 'heading':
        return (
          <div key={index} className="content-editor-item">
            <div className="item-header">
              <span className="item-type">{item.type === 'text' ? '文字' : '標題'}</span>
              <button className="delete-btn" onClick={() => handleRemoveContent(index)}>✕</button>
            </div>
            <textarea
              value={item.value}
              onChange={(e) => handleContentChange(index, 'value', e.target.value)}
              placeholder={item.type === 'heading' ? '輸入標題' : '輸入文字內容'}
              className="editor-textarea"
            />
          </div>
        );

      case 'list':
        return (
          <div key={index} className="content-editor-item">
            <div className="item-header">
              <span className="item-type">列表</span>
              <button className="delete-btn" onClick={() => handleRemoveContent(index)}>✕</button>
            </div>
            <div className="list-editor">
              {item.value.map((listItem, i) => (
                <input
                  key={i}
                  type="text"
                  value={listItem}
                  onChange={(e) => {
                    const newList = [...item.value];
                    newList[i] = e.target.value;
                    handleContentChange(index, 'value', newList);
                  }}
                  placeholder={`項目 ${i + 1}`}
                  className="list-input"
                />
              ))}
              <button
                className="add-list-item-btn"
                onClick={() => {
                  const newList = [...item.value, ''];
                  handleContentChange(index, 'value', newList);
                }}
              >
                + 添加項目
              </button>
            </div>
          </div>
        );

      case 'image':
      case 'video':
        return (
          <div key={index} className="content-editor-item">
            <div className="item-header">
              <span className="item-type">{item.type === 'image' ? '圖片' : '影片'}</span>
              <button className="delete-btn" onClick={() => handleRemoveContent(index)}>✕</button>
            </div>
            <input
              type="text"
              value={item.title || ''}
              onChange={(e) => handleContentChange(index, 'title', e.target.value)}
              placeholder="標題（選填）"
              className="editor-input"
            />
            <div className="file-upload">
              <label htmlFor={`file-input-${index}`} className="file-label">
                <input
                  id={`file-input-${index}`}
                  type="file"
                  accept={item.type === 'image' ? 'image/*' : 'video/*'}
                  onChange={(e) => handleFileUpload(index, e)}
                  className="file-input"
                />
                <p className="file-hint">{item.value ? '✓ 已上傳' : '點擊選擇文件'}</p>
              </label>
            </div>
          </div>
        );

      case 'table':
        return (
          <div key={index} className="content-editor-item">
            <div className="item-header">
              <span className="item-type">表格</span>
              <button className="delete-btn" onClick={() => handleRemoveContent(index)}>✕</button>
            </div>
            <div className="table-editor">
              <div className="headers">
                {item.value.headers.map((header, i) => (
                  <input
                    key={i}
                    type="text"
                    value={header}
                    onChange={(e) => {
                      const newHeaders = [...item.value.headers];
                      newHeaders[i] = e.target.value;
                      handleContentChange(index, 'value', {
                        ...item.value,
                        headers: newHeaders
                      });
                    }}
                    placeholder={`欄位 ${i + 1}`}
                    className="header-input"
                  />
                ))}
              </div>
              {item.value.rows.map((row, rowIndex) => (
                <div key={rowIndex} className="table-row">
                  {row.map((cell, cellIndex) => (
                    <input
                      key={cellIndex}
                      type="text"
                      value={cell}
                      onChange={(e) => {
                        const newRows = [...item.value.rows];
                        newRows[rowIndex][cellIndex] = e.target.value;
                        handleContentChange(index, 'value', {
                          ...item.value,
                          rows: newRows
                        });
                      }}
                      placeholder="輸入內容"
                      className="cell-input"
                    />
                  ))}
                </div>
              ))}
              <button
                className="add-row-btn"
                onClick={() => {
                  const newRows = [...item.value.rows];
                  newRows.push(new Array(item.value.headers.length).fill(''));
                  handleContentChange(index, 'value', {
                    ...item.value,
                    rows: newRows
                  });
                }}
              >
                + 添加行
              </button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="editor-modal-overlay">
      <div className="editor-modal">
        <div className="editor-header">
          <h2>編輯攻略</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        <div className="editor-body">
          {/* 標題編輯 */}
          <div className="editor-section">
            <label className="section-label">攻略標題</label>
            <input
              type="text"
              value={editedGuide.title}
              onChange={handleTitleChange}
              className="title-input"
            />
          </div>

          {/* 標籤編輯 */}
          <div className="editor-section">
            <label className="section-label">標籤</label>
            <div className="tags-editor">
              {allTags.map(tag => (
                <button
                  key={tag}
                  className={`tag-option ${editedGuide.tags.includes(tag) ? 'selected' : ''}`}
                  onClick={() => handleTagToggle(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>
            <div className="new-tag-input">
              <input
                type="text"
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAddNewTag()}
                placeholder="添加新標籤"
                className="tag-input"
              />
              <button onClick={handleAddNewTag} className="add-tag-btn">+</button>
            </div>
          </div>

          {/* 內容編輯 */}
          <div className="editor-section">
            <label className="section-label">內容</label>
            <div className="content-editor">
              {editedGuide.content.map((item, index) =>
                renderContentEditor(item, index)
              )}
            </div>

            {/* 添加內容按鈕 */}
            <div className="add-content-buttons">
              <button onClick={() => handleAddContent('text')} className="add-btn">+ 文字</button>
              <button onClick={() => handleAddContent('heading')} className="add-btn">+ 標題</button>
              <button onClick={() => handleAddContent('list')} className="add-btn">+ 列表</button>
              <button onClick={() => handleAddContent('table')} className="add-btn">+ 表格</button>
              <button onClick={() => handleAddContent('image')} className="add-btn">+ 圖片</button>
              <button onClick={() => handleAddContent('video')} className="add-btn">+ 影片</button>
            </div>
          </div>
        </div>

        <div className="editor-footer">
          <button className="cancel-btn" onClick={onClose}>取消</button>
          <button className="save-btn" onClick={() => onSave(editedGuide)}>保存</button>
        </div>
      </div>
    </div>
  );
}

export default GuideEditor;
