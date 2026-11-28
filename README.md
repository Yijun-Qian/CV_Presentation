# CV Presentation · 具身智能科研展示站

蓝色科研风 / 未来感的个人科研作品集**静态站点骨架**，面向 GitHub Pages 部署。
采用 **多页面 + 固定 3D 背景**的结构：内容按主题拆分为 6 个路由页面，3D 场景在页面切换时持续存在并平滑运镜。

当前版本只实现框架、视觉与交互，所有个人信息与成果内容均来自 `src/data/mock/` 的示例数据（mock）与语义化占位符。

> 技术栈：Vite 7 + React 19 + TypeScript 5.9 + Zustand 5 + React Router 7 + React Three Fiber 9 + drei + postprocessing + framer-motion

![首页预览](docs/preview.jpg)

> 预览：首页、抽象智能体线框、神经节点面板与页面导览（内容均为示例数据）。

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
| 路由 | `react-router-dom` 的 **HashRouter**，URL 形如 `/#/research`；GitHub Pages 静态托管无需 404.html 回退 |
| 页面切换 | framer-motion 入场动画 + 滚动复位 + 路由同步 Zustand；3D 相机按当前页面平滑插值 |
| 3D 主题 | 抽象智能体线框 + 神经节点网络 + 粒子星云 + 空间网格 + 地面扫描波，全部程序化几何体，无外部模型/贴图依赖 |
| 状态管理 | `useSceneStore` 管理 3D 与跨页交互，`useUIStore` 管理纯 UI；高频数据在 `useFrame` 中通过 `getState()` 读取 |
| 内容与视图 | 内容集中在 `src/data/mock/*`，页面只消费类型化数据；替换真实信息不需要改组件 |
| 部署 | `base` 由仓库名/环境变量计算，`gh-pages` 发布 `dist`，`public/.nojekyll` 防止 Jekyll 处理静态资源 |
| 视觉 | 深空蓝背景 + 冰蓝强调色 + 玻璃面板 + 等宽字体 HUD；CSS 变量分层，未引入 Tailwind |

---

## 页面结构

| 路由 | 页面 | 主要内容 |
| --- | --- | --- |
| `/` | 首页 | 定位、统计、3D 节点入口、页面导览 |
| `/about` | 简介 | 摘要、研究关键词、身份信息、研究原则 |
| `/research` | 研究 | 四个研究方向 + 从问题到实机的流程 |
| `/publications` | 成果 | 标签筛选 + 论文列表 |
| `/projects` | 项目 | 实验平台 / 硬件 / 开源工程卡片 |
| `/contact` | 联系 | 联系方式、合作形式、行动入口 |
| `*` | 404 | 未匹配路由的降级页面 |

页面底部有「上一页 / 下一页」导航，顶部导航与右侧页面指示器均基于当前路由高亮。

> HashRouter 的实际 URL 会带 `#`，例如 `https://<user>.github.io/CV_Presentation/#/research`。
> 若要改成无 `#` 的 BrowserRouter，需要额外提供 GitHub Pages 的 `404.html` 回退，见部署章节。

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
├─ index.html                     # HTML 入口（SEO / favicon / 标题占位符）
├─ vite.config.ts                 # base 路径、@ 别名、构建配置
├─ tsconfig.json                  # 项目引用
├─ tsconfig.app.json              # 应用侧严格类型配置
├─ tsconfig.node.json             # vite.config.ts 的类型配置
├─ .env.production.example        # GitHub Pages base 覆盖示例
├─ public/
│  ├─ .nojekyll                   # GitHub Pages 必需
│  └─ favicon.svg
├─ src/
│  ├─ main.tsx                    # HashRouter + React 挂载
│  ├─ App.tsx                     # 布局、路由表、页面过渡、全局 Hook
│  ├─ types/                      # 内容 / 场景类型定义
│  │  ├─ content.ts
│  │  ├─ scene.ts
│  │  └─ index.ts
│  ├─ config/
│  │  └─ sections.ts              # 导航项、每页相机位姿、质量档位
│  ├─ data/mock/                  # ★ 所有示例内容（替换入口）
│  │  ├─ profile.ts               # 个人信息、研究原则、合作形式
│  │  ├─ research.ts              # 研究方向、研究流程
│  │  ├─ publications.ts          # 论文
│  │  ├─ projects.ts              # 项目
│  │  ├─ scene.ts                 # 3D 节点 / 连线数据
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
│  │  ├─ layout/                  # NavBar / PageRail / HudFrame / Footer
│  │  └─ ui/                      # PageFrame / PageNav / Loading / Console / NodePanel …
│  ├─ styles/                     # base / layout / components / sections / pages / animations
│  └─ utils/                      # 占位符渲染、页面路径、场景数据派生
└─ package.json
```

### 关键配置

- **路径别名**：`@/* → src/*`（见 `vite.config.ts` 与 `tsconfig.app.json`）
- **严格类型**：`strict`、`noUnusedLocals`、`verbatimModuleSyntax`
- **GitHub Pages base**：`vite.config.ts` 中默认 `CV_Presentation`，可通过环境变量覆盖（见部署章节）
- **路由**：`src/main.tsx` 中 `HashRouter` 包裹 `<App />`
- **页面路径映射**：`src/utils/navigation.ts` 的 `PAGE_PATHS`
- **页面切换同步**：`src/hooks/useRouteSync.ts`

---

## 3D 场景实现

场景由代码生成，不依赖外部 `.glb` / 贴图，因此仓库体积小、部署无资源 404 风险。

| 元素 | 文件 | 实现要点 |
| --- | --- | --- |
| 抽象智能体 | `src/three/AgentCore.tsx` | 二十面体线框 + 发光内核 + 三层轨道环与卫星节点；悬停放大、点击选中 |
| 神经节点网络 | `src/three/NeuralGraph.tsx` | 6 个节点 + 8 条连线（BufferGeometry 一次构建），逐节点 hover / click |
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
首页节点列表 → hoverNode / selectNode → 3D 同步高亮
研究方向卡片 → hoverNode / selectNode → 3D 对应节点联动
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
├─ layout.css       # 导航、移动端抽屉、HUD、页面指示器、页脚
├─ components.css   # 3D 控制台、节点详情、Tooltip、启动加载层
├─ sections.css     # 首页 hero、简介、研究方向、论文、项目、联系
├─ pages.css        # 页面导览、研究原则、研究闭环、合作状态、翻页、404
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

`mobileNavOpen`、`bootProgress`、`booted`、`publicationTag`、`consoleOpen` 及对应 action。

> 首次加载时 `useSceneStore` 会从 `window.location.hash` 推断当前页面，避免深链接先播放首页相机。
> 高频数据（`pointer`、`scrollProgress`）仍以 `getState()` 在 `useFrame` 内读取。

### 交互清单

1. 顶部导航 / 右侧页面指示器 / 首页导览卡片 / 页面底部翻页 → 路由跳转
2. 页面切换 → 入场动画 + 滚动复位 + 相机运镜 + 导航高亮 + `document.title` 更新
3. 浏览器前进 / 后退 → HashRouter 正常响应，页面与 3D 相机同步
4. 3D 节点悬停 → 节点放大、光环增强、光标 Tooltip、页面光标变为 pointer
5. 3D 节点点击 → 右侧（移动端底部）详情面板，ESC 或点击空白关闭
6. 首屏节点列表 → 与 3D 场景双向联动
7. 研究方向卡片 → 悬停预亮对应 3D 节点，点击打开详情
8. 3D 控制台 → 自动旋转 / 后期处理 / 网格 / 质量档 / 重置
9. 论文标签筛选 → `useUIStore.publicationTag` + AnimatePresence 列表过渡
10. 启动加载层 → 等待 WebGL 就绪 + 自检日志进度，8 秒失败保护
11. 鼠标视差、滚动纵深、自动旋转、扫描波纹等氛围动效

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

### 2. package.json 部署脚本（已内置）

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

`--dotfiles` 用于把 `dist/.nojekyll` 一并发布，避免 GitHub Pages 的 Jekyll 处理导致资源异常。

### 3. GitHub 仓库设置

1. 将代码推送到 GitHub（版本控制操作由你本人完成）。
2. 在仓库 **Settings → Pages** 中：
   - **Source** 选择 **Deploy from a branch**
   - **Branch** 选择 `gh-pages`，目录选 `/ (root)`
   - 保存
3. 首次部署后等待 1–2 分钟，访问 `https://<username>.github.io/<repository>/`。

### 4. 本地构建与部署触发命令

```bash
npm install
npm run build      # 生成 dist/
npm run preview    # 本地检查生产构建（注意 URL 带 base 路径）
npm run deploy     # 由你手动执行：构建并发布到 gh-pages 分支
```

预览地址：`http://127.0.0.1:4173/CV_Presentation/`，页面路由为
`http://127.0.0.1:4173/CV_Presentation/#/research` 等。

> 本项目不会自动执行 git commit / push。`npm run deploy` 由 gh-pages 完成发布，
> 是否需要先提交源码由你自行决定。

### 5. 路由与静态资源 404 排查

| 现象 | 原因 | 处理 |
| --- | --- | --- |
| 页面白屏、`assets/*.js` 404 | base 与仓库名不一致 | 用 `VITE_REPO_NAME` / `VITE_BASE_PATH` 重新构建 |
| 页面能开但样式丢失 | 浏览器缓存旧 HTML | 强制刷新 / 重新部署 |
| 直接访问 `/about` 404 | HashRouter 的路由在 `#` 后面 | 使用 `/#/about`；若需要无 `#` 路径，改用 BrowserRouter 并提供 `404.html` 回退 |
| `_` 开头目录 404 | Jekyll 忽略 | 确认 `dist/.nojekyll` 存在，部署命令带 `--dotfiles` |
| 预览地址不对 | `vite preview` 使用生产 base | 访问 `http://127.0.0.1:4173/<repo>/` |
| favicon 404 | 未复制 public 资源 | `npm run build` 时 Vite 会自动复制 `public/` 到 `dist/` |

---

## 占位内容规范

### 渲染机制

`src/utils/placeholders.tsx` 会把字符串中的 `{{TOKEN}}` 渲染为
带虚线框的 `<TOKEN>` 样式（保留 `title` 提示），因此：

- 占位符在页面上**可见且好识别**，不会误以为是正式内容；
- 替换时只需改成真实文本，无需改组件；
- `href` 中包含占位符时，点击会被阻止，防止跳到无效地址。

### 占位符清单

| 占位符 | 位置 | 含义 |
| --- | --- | --- |
| `{{NAME}}` | `profile.ts` / `index.html` | 姓名 |
| `{{LATIN_NAME}}` | `profile.ts` | 英文名 / 拼音 |
| `{{AFFILIATION}}` | `profile.ts` | 单位 / 学校 |
| `{{LAB_NAME}}` | `profile.ts` | 实验室 |
| `{{LOCATION}}` | `profile.ts` | 所在地 |
| `{{EMAIL}}` | `profile.ts` | 邮箱（同时用于 mailto） |
| `{{GITHUB_USERNAME}}` | `profile.ts` | GitHub 用户名 |
| `{{SCHOLAR_ID}}` | `profile.ts` | Google Scholar ID |
| `{{CV_URL}}` | `profile.ts` | CV / PDF 链接 |
| `{{CO_AUTHOR_1..4}}` / `{{ADVISOR}}` | `publications.ts` | 合作者 / 导师 |
| `{{ARXIV_ID_01..06}}` | `publications.ts` | arXiv 编号 |
| `{{REPO_01}}` / `{{PROJECT_PAGE_URL}}` / `{{VIDEO_URL}}` | `publications.ts` | 论文附带链接 |
| `{{PROJECT_URL_01..03}}` | `projects.ts` | 项目主页 |
| 由 token 生成 | 页面渲染 | 自动显示为带虚线框的 `<TOKEN>` 标签 |

> `profile.role / tagline / bio / researchPrinciples / availability / stats`、论文标题、
> 项目描述、研究方向与流程文字等目前是 **语义合理的 mock 文案**，可直接改写为真实内容。

### 内容替换步骤

1. `src/data/mock/profile.ts`：姓名、单位、联系方式、简介、研究原则、合作形式、统计数字。
2. `src/data/mock/research.ts`：研究方向、研究流程。
3. `src/data/mock/publications.ts`：年份、会议、标题、作者、标签、状态、链接。
4. `src/data/mock/projects.ts`：项目名称、描述、角色、技术栈、指标、链接。
5. `src/data/mock/scene.ts`：3D 节点名称、描述、指标；如需增减节点，同步 `SCENE_EDGES` 与 `RESEARCH_NODE_LINK`（`ResearchPage.tsx`）。
6. `index.html`：站点标题、SEO 与 `og:*`（当前含 `{{NAME}}`）。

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
| 首页 | `http://localhost:5173/#/` | `https://<user>.github.io/<repo>/#/` |
| 简介 | `http://localhost:5173/#/about` | `https://<user>.github.io/<repo>/#/about` |
| 研究 | `http://localhost:5173/#/research` | `https://<user>.github.io/<repo>/#/research` |
| 成果 | `http://localhost:5173/#/publications` | `https://<user>.github.io/<repo>/#/publications` |
| 项目 | `http://localhost:5173/#/projects` | `https://<user>.github.io/<repo>/#/projects` |
| 联系 | `http://localhost:5173/#/contact` | `https://<user>.github.io/<repo>/#/contact` |

### 自定义入口速查

| 想改什么 | 去哪里 |
| --- | --- |
| 站点标题 / SEO | `index.html` |
| 姓名 / 单位 / 联系方式 / 研究原则 / 合作形式 | `src/data/mock/profile.ts` |
| 论文 / 项目 / 研究方向 / 流程 | `src/data/mock/publications.ts` / `projects.ts` / `research.ts` |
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
| ≥ 1200px | 完整导航 + 右侧页面指示器 + HUD 侧边文字 |
| 960–1200px | 导航收窄，页面指示器保留，隐藏 HUD 侧文字 |
| ≤ 960px | 导航折叠为汉堡菜单，移动端抽屉 |
| ≤ 900px | 首屏单列，简介单列，项目 2 列，导览/原则/流程重排 |
| ≤ 768px | 项目/研究单列，论文条目单列，3D 相机拉远，节点详情改为底部面板 |
| ≤ 640px | 导览、原则、流程单列，翻页导航紧凑 |
| ≤ 520px | 按钮全宽、标签换行、隐藏品牌副标题 |

---

## 已知限制

- HashRouter 的路由在 `#` 之后，直接访问 `/about` 会 404；导航与分享链接请使用 `/#/about`。
- 3D 悬停依赖鼠标（`hover: hover`）；移动端通过首页节点列表 / 研究方向卡片点击打开详情。
- 节点详情面板是轻量展示层，未做完整焦点陷阱；如需无障碍弹窗可接入 `@reach/dialog` 等。
- 占位符链接在替换前会被阻止跳转，这是有意为之；联系页的邮箱按钮在占位状态下不可用。
- 首屏加载动画依赖 rAF；无头浏览器/后台标签页可能节流，正常浏览器不受影响。
- `THREE.Clock` 的弃用 warning 来自 React Three Fiber / drei 内部，不影响构建与运行。
