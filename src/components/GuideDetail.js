import React, { useState, useEffect } from 'react';
import '../styles/GuideDetail.css';

function GuideDetail({ guide, onEdit, isAuthenticated }) {
  if (!guide) {
    return (
      <div className="guide-detail">
        <div className="empty-detail">
          <p>請選擇一篇攻略查看詳情</p>
        </div>
      </div>
    );
  }

  const renderContent = (contentArray) => {
    return contentArray.map((item, index) => {
      switch (item.type) {
        case 'text':
          return <p key={index} className="content-text">{item.value}</p>;
        
        case 'heading':
          return <h3 key={index} className="content-heading">{item.value}</h3>;
        
        case 'list':
          return (
            <ul key={index} className="content-list">
              {item.value.map((listItem, i) => (
                <li key={i}>{listItem}</li>
              ))}
            </ul>
          );
        
        case 'table':
          return (
            <div key={index} className="table-wrapper">
              <table className="content-table">
                <thead>
                  <tr>
                    {item.value.headers.map((header, i) => (
                      <th key={i}>{header}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {item.value.rows.map((row, i) => (
                    <tr key={i}>
                      {row.map((cell, j) => (
                        <td key={j}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        
        case 'image':
          return (
            <div key={index} className="content-image">
              <img src={item.value} alt={item.title || '攻略圖片'} />
              {item.title && <p className="image-title">{item.title}</p>}
            </div>
          );
        
        case 'video':
          return (
            <div key={index} className="content-video">
              <video controls width="100%">
                <source src={item.value} type="video/mp4" />
                您的瀏覽器不支持視頻播放
              </video>
              {item.title && <p className="video-title">{item.title}</p>}
            </div>
          );
        
        default:
          return null;
      }
    });
  };

  return (
    <div className="guide-detail">
      <div className="detail-header">
        <div className="header-content">
          <h2>{guide.title}</h2>
          <div className="detail-tags">
            {guide.tags.map(tag => (
              <span key={tag} className="detail-tag">{tag}</span>
            ))}
          </div>
        </div>
        <button className="edit-button" onClick={() => onEdit(guide)}>
          ✏️ 編輯
        </button>
        {!isAuthenticated && <p className="lock-hint">🔒 登入以編輯</p>}
      </div>
      <div className="detail-content">
        {renderContent(guide.content)}
      </div>
    </div>
  );
}

export default GuideDetail;
