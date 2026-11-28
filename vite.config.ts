import { fileURLToPath, URL } from 'node:url';
import { defineConfig, loadEnv } from 'vite';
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
    plugins: [react()],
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
