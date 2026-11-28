import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App';
import '@/styles/index.css';

const container = document.getElementById('root');
if (!container) {
  throw new Error('未找到 #root 容器，请检查 index.html');
}

// HashRouter：GitHub Pages 静态托管下无需 404.html 回退，
// 直接访问 https://<user>.github.io/<repo>/#/research 也能正确渲染。
createRoot(container).render(
  <StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>,
);
