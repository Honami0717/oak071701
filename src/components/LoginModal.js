import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import '../styles/LoginModal.css';

function LoginModal({ isOpen, onClose }) {
  const { login } = useAuth();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // 模擬延遲
    setTimeout(() => {
      if (login(password)) {
        setPassword('');
        onClose();
      } else {
        setError('密碼不正確');
      }
      setLoading(false);
    }, 300);
  };

  const handleClose = () => {
    setPassword('');
    setError('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="login-modal-overlay">
      <div className="login-modal">
        <div className="login-header">
          <h2>編輯模式</h2>
          <button className="close-btn" onClick={handleClose}>✕</button>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label>密碼</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="輸入密碼以開啟編輯模式"
              className="password-input"
              disabled={loading}
              autoFocus
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button
            type="submit"
            className="login-btn"
            disabled={loading || !password.trim()}
          >
            {loading ? '驗證中...' : '登入'}
          </button>

          <button
            type="button"
            className="cancel-btn"
            onClick={handleClose}
            disabled={loading}
          >
            取消
          </button>
        </form>
      </div>
    </div>
  );
}

export default LoginModal;
