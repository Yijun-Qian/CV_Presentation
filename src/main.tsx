import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import '@/styles/index.css';

const container = document.getElementById('root');
if (!container) {
  throw new Error('未找到 #root 容器，请检查 index.html');
}

// BrowserRouter + 部署 base：生产环境路由形如 /CV_Presentation/about。
// GitHub Pages 的深链接由构建产物 404.html（index.html 副本）回退。
const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || undefined;

createRoot(container).render(
  <StrictMode>
    <BrowserRouter basename={basename}>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
