# 🎮 遊戲攻略庫 - 部署指南

## 概述

您的遊戲攻略庫已經配置好密碼保護，只有您可以編輯內容。其他人可以查看所有攻略，但無法修改。

## 預設設定

- **預設密碼**：`meowmaple2024`
- **推薦修改**：請在發布前修改密碼

## 修改密碼

1. 打開文件：`src/context/AuthContext.js`
2. 找到這一行：
   ```javascript
   const [authPassword, setAuthPassword] = useState('meowmaple2024');
   ```
3. 將 `'meowmaple2024'` 替換為您的密碼
4. 重新構建：`npm run build`

## 部署選項

### 選項 1：使用 GitHub Pages（免費，推薦）

1. **創建 GitHub 倉庫**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOU/guide-library.git
   git push -u origin main
   ```

2. **在 package.json 中添加 homepage**
   ```json
   "homepage": "https://YOU.github.io/guide-library"
   ```

3. **安裝 gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

4. **在 package.json 中添加部署腳本**
   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d build"
   }
   ```

5. **部署**
   ```bash
   npm run deploy
   ```

6. **在 GitHub 設定中啟用 GitHub Pages**（Settings → Pages → Source：gh-pages branch）

### 選項 2：使用 Netlify（免費，強大）

1. **連接 GitHub 倉庫**
   - 訪問 [netlify.com](https://netlify.com)
   - 點擊「New site from Git」
   - 選擇您的 GitHub 倉庫

2. **配置構建設定**
   - Build command: `npm run build`
   - Publish directory: `build`

3. **自動部署**
   - 每當您 push 到 main 分支時，Netlify 自動構建和部署

### 選項 3：使用 Vercel（免費）

1. **連接 GitHub**
   - 訪問 [vercel.com](https://vercel.com)
   - 導入您的 GitHub 倉庫

2. **自動部署**
   - Vercel 自動偵測 React 應用
   - 每次 push 時自動部署

### 選項 4：自己的伺服器

1. **構建生產版本**
   ```bash
   npm run build
   ```

2. **上傳 `build` 文件夾內容到您的伺服器**
   - 使用 FTP、SCP 或其他方式

3. **配置 Web 伺服器**
   - 指向 `build` 文件夾
   - 配置 URL 重寫（所有路由指向 index.html）

   **Nginx 配置示例**：
   ```nginx
   server {
     listen 80;
     server_name your-domain.com;
     
     location / {
       root /var/www/guide-library/build;
       try_files $uri $uri/ /index.html;
     }
   }
   ```

   **Apache 配置示例**：
   在 `build` 文件夾中創建 `.htaccess`：
   ```apache
   <IfModule mod_rewrite.c>
     RewriteEngine On
     RewriteCond %{DOCUMENT_ROOT}%{REQUEST_FILENAME} -f [OR]
     RewriteCond %{DOCUMENT_ROOT}%{REQUEST_FILENAME} -d
     RewriteRule ^ - [L]
     RewriteRule ^ /index.html [L]
   </IfModule>
   ```

## 數據持久化

- **所有攻略數據存儲在瀏覽器 localStorage 中**
- **訪問者看不到密碼保護的編輯功能**
- **只有輸入正確密碼的用戶才能編輯**

## 安全提示

1. ✅ **修改預設密碼**（重要！）
2. ✅ **使用 HTTPS**（生產環境必須）
3. ✅ **定期備份數據**
   - 每隔一段時間導出 localStorage 內容
   - 將 `build` 文件夾備份到雲端

## 導出數據（備份）

在瀏覽器控制台運行：
```javascript
// 導出所有攻略數據
const data = localStorage.getItem('guideLibraryData');
console.log(data);

// 複製輸出的 JSON，保存到文件備份
```

## 導入數據（恢復）

如需恢復備份：
```javascript
// 粘貼之前的數據
localStorage.setItem('guideLibraryData', '[您的備份JSON數據]');
location.reload();
```

## 常見問題

**Q: 訪問者如何查看攻略？**
A: 他們可以自由訪問和瀏覽所有攻略，但無法編輯、新增或刪除。

**Q: 我忘記了密碼怎麼辦？**
A: 修改 `src/context/AuthContext.js` 中的密碼並重新部署。

**Q: 可以離線使用嗎？**
A: 可以。下載 `build` 文件夾中的所有文件到本地，用瀏覽器打開 `index.html`。

**Q: 可以自定義密碼嗎？**
A: 可以。修改 `src/context/AuthContext.js` 中的 `authPassword`。

**Q: 多人編輯怎麼辦？**
A: 目前只支持單一密碼。所有擁有密碼的人都可以編輯。如需多用戶支持，可以後期添加。

## 需要幫助？

- 查看 React 部署文檔：https://create-react-app.dev/deployment/
- Netlify 部署指南：https://docs.netlify.com/
- Vercel 部署指南：https://vercel.com/docs
