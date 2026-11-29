# CV Presentation · 钱奕钧的个人主页

蓝色科研风 / 未来感的本科学习主页，面向 GitHub Pages 部署。
采用 **多页面 + 固定 3D 背景**的结构：内容按主题拆分为 6 个路由页面，3D 场景在页面切换时持续存在并平滑运镜。

内容已按个人资料更新：姓名、本科阶段与专业为真实信息；尚未提供的单位、联系方式、论文与项目统一显示为「敬请期待」。

> 技术栈：Vite 7 + React 19 + TypeScript 5.9 + Zustand 5 + React Router 7 + React Three Fiber 9 + drei + postprocessing + framer-motion

---

## 目录

- [方案思考](#方案思考)
- [页面结构](#页面结构)
- [项目初始化](#项目初始化)
- [3D 场景实现](#3d-场景实现)
- [样式与动效](#样式与动效)
- [交互与状态管理](#交互与状态管理)
- [部署配置（GitHub Pages）](#部署配置github-pages)
- [占位内容规范](#占位内容规范)
- [使用说明](#使用说明)
- [性能与响应式](#性能与响应式)
- [已知限制](#已知限制)

---

## 方案思考

| 维度 | 设计决策 |
| --- | --- |
| 页面形态 | 6 个独立路由页面（首页 / 简介 / 研究 / 成果 / 项目 / 联系），固定 3D 画布作为共享背景，页面内容覆盖其上 |
| 路由 | `react-router-dom` 的 **BrowserRouter**，URL 形如 `/research`；构建时自动生成 `404.html` 作为 GitHub Pages 深链接回退 |
| 页面切换 | framer-motion 入场动画 + 滚动复位 + 路由同步 Zustand；3D 相机按当前页面平滑插值 |
| 3D 主题 | 抽象智能体线框 + 神经节点网络 + 粒子星云 + 空间网格 + 地面扫描波，全部程序化几何体，无外部模型/贴图依赖 |
| 状态管理 | `useSceneStore` 管理 3D 与跨页交互，`useUIStore` 管理纯 UI；高频数据在 `useFrame` 中通过 `getState()` 读取 |
| 内容与视图 | 内容集中在 `src/data/mock/*`，页面只消费类型化数据；替换真实信息不需要改组件 |
| 部署 | GitHub Actions 构建 `dist` 并发布 Pages（同时保留 `gh-pages` 本地发布脚本） |
| 视觉 | 深空蓝背景 + 冰蓝强调色 + 玻璃面板 + 等宽字体 HUD；CSS 变量分层，未引入 Tailwind |

---

## 页面结构

| 路由 | 页面 | 主要内容 |
| --- | --- | --- |
| `/` | 首页 | 沉浸式主题页、线框球右侧布局、六顶点页面入口（无顶部导航栏） |
| `/about` | 简介 | 姓名、照片、学校、邮箱、身份信息、学习原则 |
| `/research` | 研究 | 具身智能相关的学习兴趣 + 入门学习路线 |
| `/publications` | 成果 | 暂无发表，「敬请期待」空状态 |
| `/projects` | 项目 | 暂无公开项目，「敬请期待」空状态 |
| `/contact` | 联系 | GitHub、交流形式、待补充联系方式 |
| `*` | 404 | 未匹配路由的降级页面 |

子页面底部有「上一页 / 下一页」导航；首页的六个页面入口固定在线框球周围，
子页面左侧提供可折叠的导航栏（桌面端默认展开，移动端为带遮罩的抽屉）。
全站不使用顶部导航栏和右侧页面指示器。

> 站点使用 BrowserRouter，地址不带 `#`，例如 `https://<user>.github.io/CV_Presentation/research`。
> GitHub Pages 的深链接由构建产物 `404.html`（`index.html` 副本）回退，见部署章节。

---

## 项目初始化

### 环境要求

- Node.js ≥ 20.19（推荐 22+ / 24）
- npm ≥ 10

### 安装与运行

```bash
npm install
npm run dev
```

开发服务器：<http://localhost:5173/>

### 目录结构

```text
CV_Presentation/
├─ .github/
│  └─ workflows/deploy.yml        # GitHub Actions 构建 + 发布 Pages
├─ index.html                     # HTML 入口（SEO / favicon / 页面标题）
├─ vite.config.ts                 # base 路径、@ 别名、构建配置
├─ tsconfig.json                  # 项目引用
├─ tsconfig.app.json              # 应用侧严格类型配置
├─ tsconfig.node.json             # vite.config.ts 的类型配置
├─ .env.production.example        # GitHub Pages base 覆盖示例
├─ images/
│  └─ individual_photo.jpg         # 个人照片（由 profile.ts 引入并打包）
├─ public/
│  ├─ .nojekyll                   # GitHub Pages 必需
│  └─ favicon.svg
├─ src/
│  ├─ main.tsx                    # BrowserRouter + React 挂载
│  ├─ App.tsx                     # 布局、路由表、页面过渡、全局 Hook
│  ├─ types/                      # 内容 / 场景类型定义
│  │  ├─ content.ts
│  │  ├─ scene.ts
│  │  └─ index.ts
│  ├─ config/
│  │  └─ sections.ts              # 导航项、每页相机位姿、质量档位
│  ├─ data/mock/                  # ★ 站点内容数据
│  │  ├─ profile.ts               # 个人资料、照片、学习原则、交流形式
│  │  ├─ research.ts              # 学习兴趣、学习路线
│  │  ├─ publications.ts          # 论文数据（当前为空，页面显示「敬请期待」）
│  │  ├─ projects.ts              # 项目数据（当前为空，页面显示「敬请期待」）
│  │  ├─ scene.ts                 # 3D 概念节点 / 连线数据
│  │  └─ index.ts
│  ├─ store/                      # Zustand
│  │  ├─ useSceneStore.ts         # 3D 场景 / 跨页交互状态
│  │  ├─ useUIStore.ts            # 导航 / 加载 / 筛选 / 控制台
│  │  └─ index.ts
│  ├─ hooks/                      # DOM / 路由 → store 的桥接
│  │  ├─ useBootSequence.ts
│  │  ├─ usePointerTracking.ts
│  │  ├─ useRouteSync.ts
│  │  └─ useMediaQuery.ts
│  ├─ three/                      # R3F 场景
│  │  ├─ SceneCanvas.tsx          # Canvas / DPR / 错误边界
│  │  ├─ Scene.tsx                # 场景装配
│  │  ├─ CameraRig.tsx            # 相机运镜与视差
│  │  ├─ AgentCore.tsx            # 抽象智能体线框
│  │  ├─ HomeNav.tsx              # 首页六顶点页面入口
│  │  ├─ NeuralGraph.tsx          # 神经节点与连线
│  │  ├─ NeuralParticles.tsx      # 粒子星云（自定义 shader）
│  │  ├─ GridFloor.tsx            # 空间网格
│  │  ├─ ScanRings.tsx            # 地面扫描波
│  │  ├─ SceneBackdrop.tsx        # 渐变背景球
│  │  ├─ Effects.tsx              # Bloom / DOF / Vignette
│  │  └─ SceneErrorBoundary.tsx
│  ├─ pages/                      # 多页面视图
│  │  ├─ HomePage.tsx
│  │  ├─ AboutPage.tsx
│  │  ├─ ResearchPage.tsx
│  │  ├─ PublicationsPage.tsx
│  │  ├─ ProjectsPage.tsx
│  │  ├─ ContactPage.tsx
│  │  ├─ NotFoundPage.tsx
│  │  └─ index.ts
│  ├─ components/
│  │  ├─ layout/                  # SideNav / HudFrame / Footer
│  │  └─ ui/                      # PageFrame / PageNav / EmptyState / Loading / Console …
│  ├─ styles/                     # base / layout / components / sections / pages / animations
│  └─ utils/                      # 占位符渲染、页面路径、场景数据派生
└─ package.json
```

### 关键配置

- **路径别名**：`@/* → src/*`（见 `vite.config.ts` 与 `tsconfig.app.json`）
- **严格类型**：`strict`、`noUnusedLocals`、`verbatimModuleSyntax`
- **GitHub Pages base**：`vite.config.ts` 中默认 `CV_Presentation`，可通过环境变量覆盖（见部署章节）
- **路由**：`src/main.tsx` 中 `BrowserRouter` 包裹 `<App />`，basename 取自 `import.meta.env.BASE_URL`
- **页面路径映射**：`src/utils/navigation.ts` 的 `PAGE_PATHS`
- **页面切换同步**：`src/hooks/useRouteSync.ts`

### 路径与资源约定

| 类型 | 约定 |
| --- | --- |
| 源码引用 | 统一使用 `@/...` 别名，避免深层相对路径 |
| 页面跳转 | 统一使用 `pagePath(id)` / `Link`，不要在组件中写死 `/CV_Presentation/...` |
| 浏览器实际地址 | 需要跨出 React Router 时使用 `browserPath(id)`，自动带部署 base |
| 个人照片 | 放在仓库根目录 `images/individual_photo.jpg`，由 `src/data/mock/profile.ts` 导入，构建后输出为 `dist/assets/individual_photo-<hash>.jpg` |
| 公共静态文件 | 放在 `public/`，构建时原样复制；`index.html` 中 favicon 使用 `%BASE_URL%favicon.svg` |
| 部署 base | 只在 `vite.config.ts` 与 `import.meta.env.BASE_URL` 中处理 |
| 深链接回退 | `vite.config.ts` 在构建后生成 `dist/404.html` |
| 生产校验 | GitHub Actions 部署后会检查页面是否仍在加载 `/src/main.tsx`（源码未构建） |

---

## 3D 场景实现

场景由代码生成，不依赖外部 `.glb` / 贴图，因此仓库体积小、部署无资源 404 风险。

| 元素 | 文件 | 实现要点 |
| --- | --- | --- |
| 抽象智能体 | `src/three/AgentCore.tsx` | 二十面体线框 + 发光内核 + 三层轨道环与卫星节点；悬停放大、点击选中 |
| 首页六顶点导航 | `src/three/HomeNav.tsx` | 在线框球周围渲染 6 个页面入口，使用 drei `Html` + 全局 navigate |
| 神经节点网络 | `src/three/NeuralGraph.tsx` | 子页面显示 6 个节点 + 8 条连线（BufferGeometry 一次构建），逐节点 hover / click |
| 粒子星云 | `src/three/NeuralParticles.tsx` | 单个 `Points` + 自定义 shader 闪烁，数量随质量档位变化 |
| 空间网格 | `src/three/GridFloor.tsx` | drei `<Grid>`，远处淡出，可在控制台关闭 |
| 扫描波纹 | `src/three/ScanRings.tsx` | 3 组 RingGeometry 循环扩散，不触发 React 渲染 |
| 背景 | `src/three/SceneBackdrop.tsx` | 渐变背景球，避免纯色死板 |
| 相机 | `src/three/CameraRig.tsx` | 按 `activeSection`（当前页面）阻尼插值；鼠标视差；移动端自动拉远 |
| 后期 | `src/three/Effects.tsx` | Bloom + DepthOfField（仅 high）+ Vignette；low 档完全跳过 |

**3D 交互链路**

```text
鼠标悬停节点 → hoverNode(id) → Zustand → 节点高亮 + 跟随光标 Tooltip
鼠标点击节点 → selectNode(id) → 详情面板 NodeDetailPanel 打开
切换页面路由 → useRouteSync → activeSection → CameraRig 运镜 + 强调色 + HUD 读数
首页顶点导航 → hoverNode / selectNode → 3D 同步高亮
研究兴趣卡片 → hoverNode / selectNode → 3D 对应节点联动
详情面板按钮 → navigate('/research') → 进入研究页面
```

**性能取舍**：无阴影、无贴图、无外部模型；DPR 上限 2；粒子数 2200 / 1500 / 800 三档；
DOF 仅 high 档开启且半分辨率；移动端默认 medium 并关闭 DOF。

---

## 样式与动效

没有使用 Tailwind，而是采用 **CSS 变量 + 分层样式表**，便于直接调整蓝色科研风主题：

```text
src/styles/
├─ index.css        # 入口，按顺序 @import
├─ base.css         # 设计令牌、重置、排版、页面容器、玻璃面板、按钮、标签
├─ layout.css       # SideNav、HUD、页脚
├─ components.css   # 3D 控制台、节点详情、Tooltip、启动加载层
├─ sections.css     # 首页 hero、简介、学习兴趣、论文、项目、联系
├─ pages.css        # 学习原则、学习闭环、交流状态、翻页、空状态、404
└─ animations.css   # keyframes 与 prefers-reduced-motion
```

- **主题色**：`--bg-0 / --accent / --accent-bright / --line` 等变量集中在 `base.css` 的 `:root`
- **玻璃面板**：`.surface`（渐变 + 边框 + backdrop blur + 角标线）
- **辉光**：Bloom 负责 3D 发光，CSS 的 `box-shadow / drop-shadow` 负责 UI
- **动效**：framer-motion 负责路由入场、卡片 Reveal、筛选列表 `AnimatePresence`、详情面板与移动端菜单；3D 动效全部在 `useFrame`
- **降级**：`<MotionConfig reducedMotion="user">` + `prefers-reduced-motion` CSS
- **2D/3D 层级**：Canvas 固定 `z-index: 0`，内容层 `z-index: 2` 且 `pointer-events: none`，
  仅导航、面板、卡片、按钮等交互元素恢复 `pointer-events: auto`，空白区域仍可悬停 3D 节点

如需 Tailwind：安装 `tailwindcss @tailwindcss/vite` 后加入 Vite 插件，
把 `src/styles/index.css` 首行改为 `@import 'tailwindcss';`，现有 CSS 可继续保留；
本项目默认不引入，以控制依赖体积并保持对蓝色主题的完全控制。

---

## 交互与状态管理

### Zustand Store

**`useSceneStore`（3D / 跨页）**

| 字段 / 方法 | 说明 |
| --- | --- |
| `activeSection` / `setActiveSection` | 当前页面（与 `SectionId` 一一对应），驱动相机、强调色、控制台读数 |
| `scrollProgress` | 当前页面的滚动进度，驱动顶部进度线与粒子纵深 |
| `hoveredNodeId` / `hoverNode` | 3D 节点悬停 |
| `selectedNodeId` / `selectNode` / `clearSelection` | 节点详情面板 |
| `autoRotate` / `toggleAutoRotate` | 自动旋转 |
| `postprocessing` / `togglePostprocessing` | 后期处理开关 |
| `showGrid` / `toggleGrid` | 地面网格开关 |
| `quality` / `setQuality` / `cycleQuality` | HIGH / MED / LOW 质量档 |
| `pointer` / `setPointer` | 归一化 + 像素坐标 |
| `reducedMotion` | 系统偏好快照 |

**`useUIStore`（纯 UI）**

`bootProgress`、`booted`、`publicationTag`、`consoleOpen`、`sideNavOpen` 及对应 action。

> 首次加载时 `useSceneStore` 会从 `window.location.pathname` 推断当前页面，避免深链接先播放首页相机。
> 高频数据（`pointer`、`scrollProgress`）仍以 `getState()` 在 `useFrame` 内读取。

### 交互清单

1. 首页线框球周围的六个页面入口 / 首页内六格页面链接 / 子页面左侧导航 / 页面底部翻页 → 路由跳转
2. 子页面左侧导航可展开 / 收起；桌面端展开时内容区自动右移，移动端为遮罩抽屉
3. 页面切换 → 入场动画 + 滚动复位 + 相机运镜 + 导航高亮 + `document.title` 更新
4. 浏览器前进 / 后退 → BrowserRouter 正常响应，页面与 3D 相机同步
5. 3D 节点悬停 → 节点放大、光环增强、光标 Tooltip、页面光标变为 pointer
6. 3D 节点点击 → 右侧（移动端底部）详情面板，ESC 或点击空白关闭
7. 首页 3D 顶点导航 → hoverNode / selectNode → 3D 同步高亮
8. 研究兴趣卡片 → 悬停预亮对应 3D 节点，点击打开详情
9. 3D 控制台 → 自动旋转 / 后期处理 / 网格 / 质量档 / 重置
10. 论文标签筛选（有论文数据时）→ `useUIStore.publicationTag` + AnimatePresence 列表过渡
11. 启动加载层 → 等待 WebGL 就绪 + 自检日志进度，8 秒失败保护
12. 鼠标视差、滚动纵深、自动旋转、扫描波纹等氛围动效

---

## 部署配置（GitHub Pages）

### 1. 确认仓库名与 base 路径

项目站点地址为 `https://<username>.github.io/<repository>/`。
默认配置按仓库名 **`CV_Presentation`** 生成 base 路径。

如果仓库名不同，任选一种方式覆盖：

```bash
# 方式 A：环境变量（Windows PowerShell）
$env:VITE_REPO_NAME = "your-repo-name"
npm run build

# 方式 B：环境变量（macOS / Linux / Git Bash）
VITE_REPO_NAME=your-repo-name npm run build

# 方式 C：写入本地环境文件（不会提交）
Copy-Item .env.production.example .env.production.local
# 然后在 .env.production.local 中写入 VITE_BASE_PATH=/
```

> 用户站点（`https://<username>.github.io/`）或自定义域名：设置 `VITE_BASE_PATH=/`。

### 2. GitHub Actions 自动部署（推荐，已内置）

`/.github/workflows/deploy.yml` 会在以下时机自动发布：

- 推送到 `main`
- 在 **Actions → Deploy to GitHub Pages → Run workflow** 手动触发

流程为：`npm ci` → `npm run build` → 上传 `dist` 为 Pages artifact → `actions/deploy-pages` 发布。
构建时会把仓库名注入 `VITE_REPO_NAME`，自动得到 `/<repository>/` 的 base 路径。

`vite.config.ts` 的 `github-pages-spa-fallback` 插件会在构建完成后把
`dist/index.html` 复制为 `dist/404.html`。这样直接访问 `/CV_Presentation/about`
时 GitHub Pages 返回 404.html，但浏览器会加载同一套 JS，由 BrowserRouter 渲染 About 页面。

首次使用前，在仓库设置里切换 Pages 来源：

1. 打开 **Settings → Pages**
2. **Build and deployment → Source** 选择 **GitHub Actions**
3. 推送 workflow 文件后，Actions 页面会出现 `Deploy to GitHub Pages` 工作流
4. 如果第一次运行时 Pages 还没启用，启用后重新运行一次该 workflow 即可

部署 job 最后会请求 `page_url` 做一次内容校验：如果页面仍在加载
`/src/main.tsx`（说明 Pages 还在发布仓库源码），workflow 会失败并提示检查
Settings → Pages 的 Source，避免出现「Actions 绿色但线上是源码」的情况。

站点地址：`https://<username>.github.io/<repository>/`。

> 绑定自定义域名或部署到用户站点时，把 workflow 中构建步骤的
> `VITE_REPO_NAME` 换成 `VITE_BASE_PATH: /`。

### 3. 备用方案：本地 gh-pages 发布

如果不想用 Actions，也可以本地构建后发布到 `gh-pages` 分支：

```json
{
  "scripts": {
    "build": "tsc -b && vite build",
    "preview": "vite preview",
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist --dotfiles"
  }
}
```

```bash
npm run deploy
```

然后把 **Settings → Pages → Source** 改为 **Deploy from a branch**，
分支选择 `gh-pages`、目录 `/ (root)`。

`--dotfiles` 用于把 `dist/.nojekyll` 一并发布。若执行后远程仓库仍只有 `main`，
说明 gh-pages 的推送没有完成（常见于 Git 凭据未配置或网络/代理问题），
可检查命令输出的报错，或直接使用上面的 Actions 方案。

> `npm run deploy` 是唯一会由脚本推送分支的命令；它只在你手动执行时运行。
> GitHub Actions 也只会在你推送 `main` 后自动运行，不会在本地替你 commit / push。

### 4. 本地构建与预览

```bash
npm install
npm run build      # 生成 dist/
npm run preview    # 本地检查生产构建（注意 URL 带 base 路径）
```

预览地址：`http://127.0.0.1:4173/CV_Presentation/`，页面路由为
`http://127.0.0.1:4173/CV_Presentation/research` 等（不带 `#`）。

构建后可以快速检查三项关键产物：

```powershell
npm run build
Test-Path dist/404.html
Get-ChildItem dist/assets/individual_photo-*.jpg
Select-String dist/index.html 'assets/index-'
```

`dist/index.html` 使用的是带 `/CV_Presentation/` base 的绝对资源路径，
因此不要直接双击用 `file://` 打开；请使用 `npm run preview` 或静态服务器。

### 5. 路由与静态资源 404 排查

| 现象 | 原因 | 处理 |
| --- | --- | --- |
| 页面白屏、`assets/*.js` 404 | base 与仓库名不一致 | 用 `VITE_REPO_NAME` / `VITE_BASE_PATH` 重新构建 |
| 页面只显示空白或源码、图片不显示、HTML 中出现 `/src/main.tsx` | Pages Source 仍是 **Deploy from a branch / main**，浏览器直接拿到了未构建的源码 | 到 Settings → Pages 把 Source 改为 **GitHub Actions**，然后重跑 `Deploy to GitHub Pages` |
| 图片 404 | 部署的是旧构建或未构建的源码；照片没有进入 artifact | 确认构建后有 `dist/assets/individual_photo-*.jpg`，并使用 GitHub Actions 部署 |
| 页面能开但样式丢失 | 浏览器缓存旧 HTML | 强制刷新 / 重新部署 |
| 直接访问 `/about` 显示 404 状态但页面正常 | GitHub Pages 无 SPA 重写，由 `404.html` 回退 | 属于预期行为；如需 HTTP 200 需服务端重写或托管平台支持 |
| `_` 开头目录 404 | Jekyll 忽略 | 确认 `dist/.nojekyll` 存在，部署命令带 `--dotfiles` |
| 预览地址不对 | `vite preview` 使用生产 base | 访问 `http://127.0.0.1:4173/<repo>/` |
| favicon 404 | 未复制 public 资源 | `npm run build` 时 Vite 会自动复制 `public/` 到 `dist/` |

---

## 占位内容规范

### 当前内容状态

站点已根据个人资料与照片更新：

| 内容 | 当前状态 | 维护位置 |
| --- | --- | --- |
| 姓名 / 英文名 / 本科阶段 / 专业 | 已填写，仅在关于页展示 | `src/data/mock/profile.ts` |
| 个人照片 | 已通过 Vite 从 `images/individual_photo.jpg` 导入，仅在关于页展示 | `profile.ts` 的 `avatarUrl` |
| 学校 | 华中科技大学 | `profile.ts` |
| 实验室 / 所在地 | 敬请期待 | `profile.ts` |
| GitHub / Email | 已填写 | `profile.ts` |
| Google Scholar / CV | 敬请期待 | `profile.ts` |
| 论文 | 暂无，页面显示「敬请期待」 | `src/data/mock/publications.ts` |
| 项目 | 暂无，页面显示「敬请期待」 | `src/data/mock/projects.ts` |
| 学习兴趣 / 学习路线 | 已按入门阶段改写 | `src/data/mock/research.ts` |
| 3D 概念节点说明 | 已按学习阶段改写 | `src/data/mock/scene.ts` |

论文页与项目页使用统一的 `EmptyState` 组件展示「敬请期待」；
当 `publications` / `projects` 数组重新加入数据后，原有列表 / 卡片会自动恢复显示。

### 占位符渲染机制

`src/utils/placeholders.tsx` 仍支持把字符串中的 `{{TOKEN}}` 渲染为
带虚线框的 `<TOKEN>` 样式（保留 `title` 提示），便于后续再次使用模板：

- 占位符在页面上**可见且好识别**，不会误以为是正式内容；
- 替换时只需改成真实文本，无需改组件；
- `href` 中包含占位符时，点击会被阻止，防止跳到无效地址。

当前真实资料中不再使用 token；未提供字段直接写「敬请期待」。

### 内容更新步骤

1. `src/data/mock/profile.ts`：补实验室、所在地、Scholar、CV 等资料，或更新简介与照片。
2. `src/data/mock/publications.ts`：按 `Publication` 类型添加论文；数组非空后论文页自动显示列表与筛选。
3. `src/data/mock/projects.ts`：按 `Project` 类型添加项目；数组非空后项目页自动显示卡片。
4. `src/data/mock/research.ts`：随着学习推进更新研究兴趣与学习路线。
5. `src/data/mock/scene.ts`：更新 3D 概念节点说明；如需增减节点，同步 `SCENE_EDGES` 与 `RESEARCH_NODE_LINK`（`ResearchPage.tsx`）。
6. `index.html`：更新站点标题、SEO 与 `og:*`。

### 新增页面

1. 在 `src/types/content.ts` 的 `SectionId` 中加入新 ID。
2. 在 `src/config/sections.ts` 增加 `NAV_ITEMS` 项（含 `summary`）与 `SECTION_SCENE` 相机配置。
3. 在 `src/utils/navigation.ts` 的 `PAGE_PATHS` 中加入路径。
4. 在 `src/pages/` 新建页面组件，使用 `PageFrame` / `PageNav` 组合页头与翻页。
5. 在 `src/pages/index.ts` 导出，并在 `App.tsx` 的 `<Routes>` 中注册。
6. 如需新数据，在 `src/data/mock/` 增加并导出。

### 扩展 Zustand

- 新的**低频 UI 状态**：加到 `useUIStore`，直接 `useUIStore((s) => s.xxx)` 订阅。
- 新的**3D 交互状态**：加到 `useSceneStore`，并在 `useFrame` 内用 `getState()` 读取；
  UI 侧用 selector 订阅，避免把高频对象放进组件 props。
- 新状态记得在 `resetInteraction()` 或初始值中处理，保证「重置」行为一致。

---

## 使用说明

### 常用命令

```bash
npm install        # 安装依赖
npm run dev        # 开发预览 http://localhost:5173/
npm run build      # 类型检查 + 生产构建（dist/）
npm run preview    # 本地预览生产构建
npm run deploy     # 构建并发布到 gh-pages（请自行确认后执行）
```

### 页面 URL

| 页面 | 开发环境 | 生产环境（GitHub Pages） |
| --- | --- | --- |
| 首页 | `http://localhost:5173/` | `https://<user>.github.io/<repo>/` |
| 简介 | `http://localhost:5173/about` | `https://<user>.github.io/<repo>/about` |
| 研究 | `http://localhost:5173/research` | `https://<user>.github.io/<repo>/research` |
| 成果 | `http://localhost:5173/publications` | `https://<user>.github.io/<repo>/publications` |
| 项目 | `http://localhost:5173/projects` | `https://<user>.github.io/<repo>/projects` |
| 联系 | `http://localhost:5173/contact` | `https://<user>.github.io/<repo>/contact` |

### 自定义入口速查

| 想改什么 | 去哪里 |
| --- | --- |
| 站点标题 / SEO | `index.html` |
| 姓名 / 照片 / 单位 / 联系方式 / 学习原则 / 交流形式 | `src/data/mock/profile.ts` |
| 论文 / 项目 / 学习兴趣 / 学习路线 | `src/data/mock/publications.ts` / `projects.ts` / `research.ts` |
| 3D 节点位置与文案 | `src/data/mock/scene.ts` |
| 每个页面的相机角度 | `src/config/sections.ts` 的 `SECTION_SCENE` |
| 导航顺序与名称 | `src/config/sections.ts` 的 `NAV_ITEMS` |
| 路由路径 | `src/utils/navigation.ts` 的 `PAGE_PATHS` |
| 蓝色主题色 / 字体 / 间距 | `src/styles/base.css` 的 `:root` |
| 自动旋转、后期、质量的默认值 | `src/store/useSceneStore.ts` |
| 加载动画时长 / 文案 | `src/hooks/useBootSequence.ts` / `LoadingOverlay.tsx` |

---

## 性能与响应式

**性能**

- `dpr` 按质量档限制（high ≤ 2、medium ≤ 1.6、low ≤ 1.2）
- 粒子用单次 `Points` 绘制 + shader 动画，不逐帧更新 BufferGeometry
- 神经连线一次性构建 BufferGeometry
- 无阴影、无贴图、无外部模型、无逐帧 React setState
- 后期处理可整体关闭；low 档自动跳过 EffectComposer；DOF 只在 high 开启且半分辨率
- 移动端自动降为 medium，并关闭 DOF
- 页面切换只重新渲染内容层，3D Canvas 不重建
- WebGL 不可用时由错误边界降级为 CSS 背景；启动层有 8 秒失败保护
- 支持 `prefers-reduced-motion`，减少旋转、视差与 CSS 动画

**响应式**

| 断点 | 行为 |
| --- | --- |
| ≥ 1281px | 首页显示线框球周围的六个顶点入口；无顶部导航栏、无右侧指示器；子页面左侧导航展开并右移内容 |
| 1024–1280px | 子页面左侧导航保持展开；首页六格页面链接 |
| ≤ 1023px | 子页面左侧导航变为遮罩抽屉，收起时左上角显示 MENU 按钮 |
| ≤ 900px | 首屏单列，简介单列，项目 2 列，原则/流程重排 |
| ≤ 768px | 项目/研究单列，内容区单列，3D 相机拉远，节点详情改为底部面板 |
| ≤ 640px | 原则、流程单列，翻页导航紧凑 |
| ≤ 520px | 按钮全宽、标签换行、首页页面链接两列 |

---

## 已知限制

- BrowserRouter 的深链接在 GitHub Pages 上由 `404.html` 回退渲染，HTTP 状态码为 404 但页面内容正常；如需严格 200，需要服务端重写或支持 SPA fallback 的托管平台。
- 3D 悬停依赖鼠标（`hover: hover`）；移动端通过首页页面链接 / 研究兴趣卡片点击打开详情。
- 节点详情面板 / 移动端侧边导航是轻量展示层，未做完整焦点陷阱；如需严格无障碍可接入 `@reach/dialog` 等。
- 联系页 Email 与 GitHub 已可用；Google Scholar / CV 显示为「敬请期待」。
- 首页不展示姓名、照片、学校、邮箱等个人资料，这些信息集中在「关于我」页。
- 论文与项目页面目前为「敬请期待」空状态，数据补入后会自动显示列表 / 卡片。
- 首屏加载动画依赖 rAF；无头浏览器/后台标签页可能节流，正常浏览器不受影响。
- `THREE.Clock` 的弃用 warning 来自 React Three Fiber / drei 内部，不影响构建与运行。
