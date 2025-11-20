import React, { useState, useMemo, useEffect, useRef } from 'react';
import './App.css';
import TagFilter from './components/TagFilter';
import GuideList from './components/GuideList';
import GuideDetail from './components/GuideDetail';
import GuideEditor from './components/GuideEditor';
import GuideModal from './components/GuideModal';
import LoginModal from './components/LoginModal';
import { AuthProvider, useAuth } from './context/AuthContext';
import { guideData, allTags as initialTags, STORAGE_KEY } from './data/guidesData';

function AppContent() {
  const { isAuthenticated, logout } = useAuth();
  const [guides, setGuides] = useState([]);
  const [allTags, setAllTags] = useState([]);
  const [selectedTags, setSelectedTags] = useState([]);
  const [selectedGuide, setSelectedGuide] = useState(null);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editingGuide, setEditingGuide] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const isInitialized = useRef(false);

  // 初始化數據 - 只執行一次
  useEffect(() => {
    if (isInitialized.current) return;
    isInitialized.current = true;

    const savedData = localStorage.getItem(STORAGE_KEY);
    let initialGuides = guideData;
    
    if (savedData) {
      try {
        initialGuides = JSON.parse(savedData);
      } catch (error) {
        console.error('Failed to parse saved data:', error);
        initialGuides = guideData;
      }
    }
    
    setGuides(initialGuides);
  }, []);

  // 更新所有標籤
  useEffect(() => {
    const tags = [...new Set(guides.flatMap(guide => guide.tags))];
    setAllTags([...initialTags, ...tags].filter((tag, index, arr) => arr.indexOf(tag) === index));
  }, [guides]);

  // 根據選擇的標籤篩選攻略
  const filteredGuides = useMemo(() => {
    if (selectedTags.length === 0) {
      return guides;
    }
    return guides.filter(guide =>
      selectedTags.some(tag => guide.tags.includes(tag))
    );
  }, [selectedTags, guides]);

  // 如果選擇的攻略被篩選掉了，清除選擇
  useEffect(() => {
    if (selectedGuide && !filteredGuides.find(g => g.id === selectedGuide.id)) {
      setSelectedGuide(null);
    }
  }, [filteredGuides, selectedGuide]);

  // 保存數據到本地存儲 - guides 變化時觸發
  useEffect(() => {
    if (guides.length > 0) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(guides));
        console.log('Data saved to localStorage:', guides.length, 'guides');
      } catch (error) {
        console.error('Failed to save data:', error);
      }
    }
  }, [guides]);

  // 編輯攻略
  const handleEditGuide = (guide) => {
    if (!isAuthenticated) {
      setIsLoginOpen(true);
      return;
    }
    setEditingGuide(guide);
    setIsEditorOpen(true);
  };

  // 新增攻略按鈕
  const handleNewGuideClick = () => {
    if (!isAuthenticated) {
      setIsLoginOpen(true);
      return;
    }
    setIsModalOpen(true);
  };

  // 保存編輯
  const handleSaveEdit = (editedGuide) => {
    const updatedGuides = guides.map(g => g.id === editedGuide.id ? editedGuide : g);
    setGuides(updatedGuides);
    setSelectedGuide(editedGuide);
    setIsEditorOpen(false);
  };

  // 新增攻略
  const handleCreateGuide = (newGuide) => {
    const guide = {
      ...newGuide,
      id: Math.max(...guides.map(g => g.id), 0) + 1
    };
    setGuides([...guides, guide]);
    setIsModalOpen(false);
  };

  // 刪除攻略
  // 刪除攻略
  const handleDeleteGuide = (guideId) => {
    if (!isAuthenticated) {
      setIsLoginOpen(true);
      return;
    }
    if (window.confirm('確定要刪除這篇攻略嗎？')) {
      const updatedGuides = guides.filter(g => g.id !== guideId);
      setGuides(updatedGuides);
      if (selectedGuide?.id === guideId) {
        setSelectedGuide(null);
      }
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <div className="header-content">
          <h1>🎮 遊戲攻略庫</h1>
          <p>MeowMaple Guide Library</p>
        </div>
        {isAuthenticated && (
          <button className="logout-btn" onClick={logout}>
            登出
          </button>
        )}
      </header>
      
      <div className="App-container">
        <aside className="sidebar">
          <div className="sidebar-content">
            <TagFilter
              tags={allTags}
              selectedTags={selectedTags}
              onTagChange={setSelectedTags}
            />
              {isAuthenticated && (
                <button className="new-guide-btn" onClick={handleNewGuideClick}>
                  + 新增攻略
                </button>
              )}
              {!isAuthenticated && (
                <button className="login-btn-header" onClick={() => setIsLoginOpen(true)}>
                  🔒 編輯模式
                </button>
              )}
          </div>
        </aside>

        <main className="main-content">
          <div className="content-grid">
            <div className="guides-section">
              <GuideList
                guides={filteredGuides}
                selectedGuide={selectedGuide}
                onSelectGuide={setSelectedGuide}
                onDelete={handleDeleteGuide}
                isAuthenticated={isAuthenticated}
              />
            </div>

            <div className="detail-section">
              <GuideDetail 
                guide={selectedGuide}
                onEdit={handleEditGuide}
                isAuthenticated={isAuthenticated}
              />
            </div>
          </div>
        </main>
      </div>

      {/* 編輯模態框 */}
      <GuideEditor
        guide={editingGuide}
        isOpen={isEditorOpen}
        onClose={() => setIsEditorOpen(false)}
        onSave={handleSaveEdit}
        allTags={allTags}
      />

      {/* 新增模態框 */}
      <GuideModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreate={handleCreateGuide}
        allTags={allTags}
      />

      {/* 登入模態框 */}
      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
      />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
