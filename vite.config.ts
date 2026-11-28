import { copyFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath, URL } from 'node:url';
import { defineConfig, loadEnv } from 'vite';
import type { Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * GitHub Pages 部署说明
 * ---------------------------------------------------------------
 * GitHub Pages 的「项目站点」地址形如：
 *   https://<username>.github.io/<repository>/
 * 因此构建时必须把 `base` 指向仓库名，否则 assets 会 404。
 *
 * 支持三种配置方式（优先级由高到低）：
 *   1. 环境变量 VITE_BASE_PATH=/xxx/      —— 完全自定义
 *   2. 环境变量 VITE_REPO_NAME=repo-name —— base 自动拼成 /repo-name/
 *   3. 默认值 DEFAULT_REPOSITORY_NAME
 *
 * 也可以把变量写进 .env.production / .env.production.local。
 */
const DEFAULT_REPOSITORY_NAME = 'CV_Presentation';

function normalizeBase(value: string): string {
  return value.endsWith('/') ? value : `${value}/`;
}

/**
 * BrowserRouter 在 GitHub Pages 上需要 404 回退：
 * 将 index.html 复制为 404.html，深链接（/repo/about）会返回 404.html，
 * 浏览器仍加载同一套 JS，并由 BrowserRouter 根据 pathname 渲染对应页面。
 */
function githubPagesSpaFallback(): Plugin {
  return {
    name: 'github-pages-spa-fallback',
    apply: 'build',
    closeBundle() {
      const outDir = resolve(process.cwd(), 'dist');
      const indexFile = resolve(outDir, 'index.html');
      if (existsSync(indexFile)) {
        copyFileSync(indexFile, resolve(outDir, '404.html'));
      }
    },
  };
}

export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const repoName = process.env.VITE_REPO_NAME ?? env.VITE_REPO_NAME;
  const configuredBase =
    process.env.VITE_BASE_PATH ??
    env.VITE_BASE_PATH ??
    (repoName ? `/${repoName}/` : undefined);

  const basePath = normalizeBase(
    configuredBase ?? `/${DEFAULT_REPOSITORY_NAME}/`,
  );

  // 开发服务器使用根路径，便于本地调试；
  // vite preview 的运行模式是 production + serve，因此也需要使用 basePath。
  const isDevServer = command === 'serve' && mode === 'development';

  return {
    base: isDevServer ? '/' : basePath,
    plugins: [react(), githubPagesSpaFallback()],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    build: {
      outDir: 'dist',
      assetsDir: 'assets',
      target: 'es2020',
      sourcemap: false,
      chunkSizeWarningLimit: 1600,
    },
    server: {
      host: true,
      port: 5173,
    },
    preview: {
      port: 4173,
    },
  };
});
