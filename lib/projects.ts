/**
 * @file 项目数据集（类型定义与全量项目数据）
 * @description 定义 Project 相关类型，并维护所有项目的展示/筛选/运维数据；文本字段采用中英双语结构
 * @author gouxinjie
 */

import { assetUrls } from '@/utils/oss';

/**
 * 多语言文本（中文 + 英文）
 */
export interface LocalizedText {
  /** 中文文案 */
  zh: string;
  /** 英文文案 */
  en: string;
}

/**
 * 构建多语言文本对象的简写辅助函数
 * @param zh - 中文文案
 * @param en - 英文文案
 * @returns 多语言文本对象
 */
const L = (zh: string, en: string): LocalizedText => ({ zh, en });

/**
 * 单个技术栈条目的类型
 */
export interface TechItem {
  /** 技术分类（中文 + 英文） */
  category: LocalizedText;
  /** 具体技术描述（中文 + 英文） */
  tech: LocalizedText;
}

/**
 * 项目状态（可根据实际情况扩展）
 */
export type ProjectStatus = '正常运行' | '开发中' | '未发布';

/**
 * 项目分类（用于展示与筛选，可按实际业务扩展）
 */
export type ProjectCategory = '平台' | '应用' | '工具' | '数据可视化' | '其他' | '学习研究';

/**
 * 完整项目信息
 */
export interface Project {
  /** 项目唯一标识（通常为简短名称） */
  id: string;
  /** 项目标题（显示名称，通常为专有名词，不翻译） */
  title: string;
  /** 项目简述（一句话概括，双语） */
  brief: LocalizedText;
  /** 项目详细描述（双语） */
  description: LocalizedText;
  /** 项目仓库地址，若无则 null */
  repoUrl: string | null;
  /** 服务器部署路径（技术信息，不翻译） */
  deployPath: string;
  /** 启动方式与部署流程说明（双语） */
  startMode: LocalizedText;
  /** 当前运行状态（枚举键，用于筛选与状态样式，不翻译） */
  status: ProjectStatus;
  /** 项目分类（枚举键，用于筛选与分类标签，双语展示通过 categoryLabel 提供） */
  category: LocalizedText;
  /** 项目标签（比分类更细的展示与筛选维度，技术名词不翻译） */
  tags: string[];
  /** 是否精选（用于首页/精选专区优先展示） */
  featured: boolean;
  /** 排序权重（数值越小越靠前） */
  order: number;
  /** 补充备注（如 CI/CD 细节，双语） */
  remark: LocalizedText;
  /** 端口信息（内外部监听情况，技术信息不翻译） */
  port: string;
  /** 公网访问 URL，若无则 null */
  url: string | null;
  /** 项目封面/轮播图列表（字符串数组，第一张为封面，用于轮播展示） */
  covers: string[];
  /** 技术栈简述（一句话概括，用顿号分隔，双语） */
  techStackBrief: LocalizedText;
  /** 详细技术栈列表（分类 + 技术，双语） */
  techStackDetail: TechItem[];
}

/**
 * 首页精选项目的展示顺序（按 id 指定，顺序即展示顺序）
 * @description 不依赖 order 字段，单独维护首页精选的挑选与排序
 */
export const homeFeaturedIds: string[] = ['blog', 'prompt', 'deepxinjie'];

/**
 * 原始项目数据（covers 为本地 /images 路径）
 */
const rawProjects: Project[] = [
  {
    id: 'mylab',
    title: 'mylab',
    category: L('平台', 'Platform'),
    tags: ['Next.js', 'React 18', 'TypeScript', 'SCSS', 'next-intl', 'Docker'],
    featured: true,
    order: 0,
    brief: L('个人技术与项目展示网站', 'Personal Tech & Projects Showcase'),
    description: L(
      '一个集中展示与归档我维护的各类 Web 应用、平台与工具的个人作品集站点，支持中英文双语浏览。首页呈现精选作品与动态视觉，项目列表可按分类 / 标签筛选，详情页轮播展示封面与技术栈；内置 AI 笔记（Markdown 文档渲染、Mermaid 图表）、AI 产品导航与 GitHub 数据看板，整体以 SCSS + CSS 变量实现双主题。',
      'A personal portfolio site that centrally showcases and archives the various web apps, platforms, and tools I maintain, with bilingual (Chinese/English) browsing. The homepage presents featured works with dynamic visuals; the projects list can be filtered by category/tags, and the detail page carousels covers and tech stacks. It includes AI Notes (Markdown rendering, Mermaid diagrams), an AI product navigator, and a GitHub data dashboard, with a dual theme implemented via SCSS + CSS variables.'
    ),
    repoUrl: 'https://github.com/gouxinjie/mylab',
    deployPath: '/var/www/mylab',
    startMode: L(
      'Docker Compose 编排（Next.js standalone 镜像 + Nginx 反代），GitHub Actions 构建镜像推送到阿里云 ACR 后由 ECS 拉取运行',
      'Orchestrated with Docker Compose (Next.js standalone image + Nginx reverse proxy). GitHub Actions builds the image and pushes it to Alibaba Cloud ACR, then ECS pulls and runs it.'
    ),
    status: '正常运行',
    remark: L(
      'GitHub Actions 自动部署，push main 触发 → 类型校验 → 构建 standalone 镜像 → 推送阿里云 ACR → SSH 解压发布包 → Docker Compose pull + up -d（滚动替换）',
      'Automated deployment via GitHub Actions: push to main triggers type checking -> build standalone image -> push to Alibaba Cloud ACR -> SSH extract release package -> Docker Compose pull + up -d (rolling replacement).'
    ),
    port: 'Next.js standalone 监听 3500，容器 Nginx 反代对外 3500，宿主机 Nginx 转发 80 → 127.0.0.1:3500',
    url: 'https://www.gouxinjie.com',
    covers: ['/images/project-cover/mylab.png', '/images/project-cover/mylab-1.png', '/images/project-cover/mylab-2.png'],
    techStackBrief: L(
      'Next.js 14、React 18、TypeScript、SCSS、next-intl 国际化、React Markdown、Mermaid、Docker Compose 部署',
      'Next.js 14, React 18, TypeScript, SCSS, next-intl i18n, React Markdown, Mermaid, Docker Compose deployment'
    ),
    techStackDetail: [
      { category: L('框架', 'Framework'), tech: L('Next.js 14（App Router）+ React 18 + TypeScript', 'Next.js 14 (App Router) + React 18 + TypeScript') },
      { category: L('样式', 'Styling'), tech: L('SCSS（变量、Mixin、BEM 语义化命名）+ CSS 变量双主题', 'SCSS (variables, mixins, BEM semantic naming) + CSS variables dual theme') },
      { category: L('国际化', 'i18n'), tech: L('next-intl（zh / en 多语言路由，中间件语言检测）', 'next-intl (zh / en multilingual routing, middleware language detection)') },
      { category: L('Markdown 渲染', 'Markdown'), tech: L('react-markdown + remark-gfm + rehype-highlight + rehype-slug + github-slugger', 'react-markdown + remark-gfm + rehype-highlight + rehype-slug + github-slugger') },
      { category: L('图表', 'Charts'), tech: L('Mermaid 11（AI 笔记流程图 / 架构图）', 'Mermaid 11 (AI notes flowcharts / architecture diagrams)') },
      { category: L('图标', 'Icons'), tech: L('lucide-react（optimizePackageImports 按需导入）', 'lucide-react (optimizePackageImports on-demand import)') },
      { category: L('字体', 'Fonts'), tech: L('@fontsource/noto-sans-sc（思源黑体）', '@fontsource/noto-sans-sc (Source Han Sans)') },
      { category: L('内容管理', 'Content'), tech: L('文件系统 Markdown（content/ai/*.md 运行时读取，content/ai-docs.ts 解析）', 'Filesystem Markdown (content/ai/*.md read at runtime, parsed by content/ai-docs.ts)') },
      { category: L('代码质量', 'Code Quality'), tech: L('ESLint + eslint-config-next', 'ESLint + eslint-config-next') },
      { category: L('包管理', 'Package Manager'), tech: L('pnpm', 'pnpm') },
      { category: L('构建', 'Build'), tech: L('Next.js standalone 输出（多阶段 Docker 镜像精简体积）', 'Next.js standalone output (multi-stage Docker image for smaller size)') },
      { category: L('CI/CD', 'CI/CD'), tech: L('GitHub Actions（构建镜像 → 推送阿里云 ACR → SSH 远程部署）', 'GitHub Actions (build image -> push to Alibaba Cloud ACR -> SSH remote deploy)') },
      { category: L('部署', 'Deployment'), tech: L('阿里云 ECS + Docker Compose（Next.js 应用 + Nginx 反代）', 'Alibaba Cloud ECS + Docker Compose (Next.js app + Nginx reverse proxy)') }
    ]
  },
  {
    id: 'blog',
    title: 'blog',
    category: L('学习研究', 'Learning'),
    tags: ['VitePress', 'Vue 3', 'TypeScript'],
    featured: true,
    order: 1,
    brief: L('我的技术博客系统', 'My Tech Blog System'),
    description: L(
      '从前端基础到框架实战，从编码提效到工程化部署，记录每个真实项目的踩坑、决策和复盘——不追热点，写自己验证过的东西',
      'From frontend fundamentals to framework practice, from coding efficiency to engineering deployment, documenting the pitfalls, decisions, and retrospectives of every real project. No hype-chasing, only writing about things I have personally verified.'
    ),
    repoUrl: 'https://github.com/gouxinjie/gouxinjie.github.io',
    deployPath: '/var/www/blog',
    startMode: L(
      'Nginx 直接托管静态文件，GitHub Actions 构建后 SCP 上传到 ECS',
      'Nginx serves static files directly; GitHub Actions builds, then SCP uploads to ECS.'
    ),
    status: '正常运行',
    remark: L(
      'GitHub Actions 自动部署，push main 触发 vitepress build → SCP 上传 dist → ECS Nginx reload',
      'Automated deployment via GitHub Actions: push to main triggers vitepress build -> SCP upload dist -> ECS Nginx reload.'
    ),
    port: '直接监听的本地80端口',
    url: 'http://blog.gouxinjie.com/',
    covers: ['/images/project-cover/blog.png', '/images/project-cover/blog-1.png', '/images/project-cover/blog-2.png'],
    techStackBrief: L(
      'VitePress、Vue 3、TypeScript、Sass、TailwindCSS、Algolia 搜索',
      'VitePress, Vue 3, TypeScript, Sass, TailwindCSS, Algolia Search'
    ),
    techStackDetail: [
      { category: L('框架', 'Framework'), tech: L('VitePress + Vue 3 + TypeScript', 'VitePress + Vue 3 + TypeScript') },
      { category: L('样式', 'Styling'), tech: L('Sass + TailwindCSS，Google Fonts (Inter / JetBrains Mono)', 'Sass + TailwindCSS, Google Fonts (Inter / JetBrains Mono)') },
      { category: L('搜索', 'Search'), tech: L('Algolia DocSearch', 'Algolia DocSearch') },
      { category: L('图表', 'Charts'), tech: L('Mermaid (vitepress-plugin-mermaid)', 'Mermaid (vitepress-plugin-mermaid)') },
      { category: L('交互', 'Interaction'), tech: L('medium-zoom 图片预览、NProgress 进度条、canvas-confetti 特效', 'medium-zoom image preview, NProgress progress bar, canvas-confetti effects') },
      { category: L('统计', 'Analytics'), tech: L('Busuanzi 访问量', 'Busuanzi page views') },
      { category: L('代码质量', 'Code Quality'), tech: L('ESLint + Prettier + vue-tsc', 'ESLint + Prettier + vue-tsc') },
      { category: L('包管理', 'Package Manager'), tech: L('pnpm', 'pnpm') },
      { category: L('CI/CD', 'CI/CD'), tech: L('GitHub Actions（ECS 自动部署 + GitHub Pages）', 'GitHub Actions (ECS auto-deploy + GitHub Pages)') },
      { category: L('部署', 'Deployment'), tech: L('GitHub Pages / Vercel / 阿里云 ECS / Gitee Pages', 'GitHub Pages / Vercel / Alibaba Cloud ECS / Gitee Pages') }
    ]
  },
  {
    id: 'prompt',
    title: 'Prompt Gallery',
    category: L('平台', 'Platform'),
    tags: ['Next.js', 'React 19', 'Supabase'],
    featured: true,
    order: 2,
    brief: L('Image2图片提示词案例平台', 'Image2 Prompt Case Library Platform'),
    description: L(
      '一个支持管理、展示和投稿 AI 图片生成提示词的完整平台。用户可以按分类/风格/场景筛选浏览案例库、收藏案例、一键复制提示词和下载图片；管理员可发布案例、审核投稿、维护标签体系和查看数据统计——从展示到管理，功能闭环完整。',
      'A complete platform for managing, showcasing, and submitting AI image-generation prompts. Users can filter and browse the library by category/style/scenario, favorite cases, one-click copy prompts, and download images; admins can publish cases, review submissions, maintain the tag system, and view statistics, a full loop from display to management.'
    ),
    repoUrl: 'https://github.com/gouxinjie/prompt-template-studio',
    deployPath: '/var/www/prompt',
    startMode: L(
      'Next.js standalone server 由 PM2 管理，Nginx 反向代理到 `127.0.0.1:5174`，GitHub Actions 构建后 rsync 上传到 ECS',
      'Next.js standalone server managed by PM2, Nginx reverse-proxied to `127.0.0.1:5174`; GitHub Actions builds then rsync uploads to ECS.'
    ),
    status: '正常运行',
    remark: L(
      'GitHub Actions 自动部署，push main 触发 `npm run build` → 生成 standalone 运行产物 → rsync 上传 deploy-artifact 到 ECS → PM2 重载 Node 服务 → Nginx reload',
      'Automated deployment via GitHub Actions: push to main triggers `npm run build` -> generate standalone artifact -> rsync upload deploy-artifact to ECS -> PM2 reload Node service -> Nginx reload.'
    ),
    port: 'Nginx 监听 80 端口反代到 5174（PM2 管理 Node 进程）',
    url: 'http://prompt.gouxinjie.com',
    covers: [
      // 注意：更换封面图后请重命名文件（如 prompt-v3.png）并同步更新此处引用，
      // 否则 next/image 优化 URL 不变，浏览器/CDN 会命中旧缓存
      '/images/project-cover/prompt-v2.png',
      '/images/project-cover/prompt-1-v2.png',
      '/images/project-cover/prompt-2-v2.png',
      '/images/project-cover/prompt-3-v2.png',
    ],
    techStackBrief: L(
      'Next.js 16、React 19、TypeScript、Supabase、SCSS Modules、Radix UI',
      'Next.js 16, React 19, TypeScript, Supabase, SCSS Modules, Radix UI'
    ),
    techStackDetail: [
      { category: L('框架', 'Framework'), tech: L('Next.js + React 19 + TypeScript', 'Next.js + React 19 + TypeScript') },
      { category: L('路由', 'Routing'), tech: L('React Router 7（页面路由）+ Next.js API Route（接口适配）', 'React Router 7 (page routing) + Next.js API Route (API adapter)') },
      { category: L('样式', 'Styling'), tech: L('SCSS Modules + TailwindCSS + CSS Variables（双主题）', 'SCSS Modules + TailwindCSS + CSS Variables (dual theme)') },
      { category: L('后端正交层', 'Backend Layer'), tech: L('Supabase Auth / Postgres / RLS / RPC', 'Supabase Auth / Postgres / RLS / RPC') },
      { category: L('UI 组件', 'UI Components'), tech: L('Radix UI (Dialog / Select / AlertDialog / Slot)', 'Radix UI (Dialog / Select / AlertDialog / Slot)') },
      { category: L('表格', 'Table'), tech: L('TanStack Table', 'TanStack Table') },
      { category: L('图标', 'Icons'), tech: L('Lucide React', 'Lucide React') },
      { category: L('Toast', 'Toast'), tech: L('Sonner', 'Sonner') },
      { category: L('存储', 'Storage'), tech: L('阿里云 OSS 浏览器直传', 'Alibaba Cloud OSS browser direct upload') },
      { category: L('校验', 'Validation'), tech: L('Zod', 'Zod') },
      { category: L('包管理', 'Package Manager'), tech: L('npm', 'npm') },
      { category: L('CI/CD', 'CI/CD'), tech: L('GitHub Actions（ECS 自动部署）+ EdgeOne Pages', 'GitHub Actions (ECS auto-deploy) + EdgeOne Pages') },
      { category: L('部署', 'Deployment'), tech: L('阿里云 ECS（PM2 + Nginx 反向代理）、EdgeOne Pages', 'Alibaba Cloud ECS (PM2 + Nginx reverse proxy), EdgeOne Pages') },
      { category: L('数据库', 'Database'), tech: L('Supabase Postgres（16 个迁移文件，含 RLS/RPC/触发器）', 'Supabase Postgres (16 migration files with RLS/RPC/triggers)') }
    ]
  },
  {
    id: 'deepxinjie',
    title: 'deepxinjie',
    category: L('应用', 'Application'),
    tags: ['React', 'FastAPI', 'Docker'],
    featured: true,
    order: 3,
    brief: L('企业级 AI 聊天网站', 'Enterprise-grade AI Chat Website'),
    description: L(
      '一个前后端分离的 AI 聊天网站，产品形态参考企业级 AI 聊天产品。支持流式对话与中断、深度思考、联网搜索与来源侧边栏、消息编辑后重新生成、基于上一轮继续生成、会话自动命名与全文搜索，并用 IndexedDB 做本地缓存实现秒开与断网恢复；桌面端与移动端双端适配',
      'A frontend/backend separated AI chat website modeled on enterprise-grade AI chat products. Supports streaming chat with interruption, deep thinking, web search with a sources sidebar, message editing and regeneration, continuation from the previous turn, auto-generated session titles and full-text search, plus IndexedDB local caching for instant rendering and offline recovery; adapted for both desktop and mobile.'
    ),
    repoUrl: 'https://github.com/gouxinjie/deepxinjie',
    deployPath: '/var/www/chat（数据库由 Docker Volume `mysql_data` 持久化，首次启动自动执行 schema.sql 建表）',
    startMode: L(
      'Docker Compose 三容器（db + api + web）→ 宿主 Nginx 反代到 127.0.0.1:3610，GitHub Actions 自动构建镜像同步；本地开发根目录 start.bat 一键启动（前端 3600 / 后端 3601）',
      'Docker Compose three containers (db + api + web) -> host Nginx reverse proxy to 127.0.0.1:3610; GitHub Actions auto-build and sync images. Local dev: start.bat one-click startup (frontend 3600 / backend 3601).'
    ),
    status: '正常运行',
    remark: L(
      'GitHub Actions 自动部署，push main 触发 docker build 前端+后端镜像 → push 阿里云 ACR（commit sha 作版本）→ scp 上传 docker-compose.yml + schema.sql → ECS docker compose pull + up -d --remove-orphans（滚动替换）→ curl /api/hello 健康检查',
      'Automated deployment via GitHub Actions: push to main triggers docker build frontend+backend images -> push to Alibaba Cloud ACR (commit sha as version) -> scp upload docker-compose.yml + schema.sql -> ECS docker compose pull + up -d --remove-orphans (rolling replacement) -> health check via curl /api/hello.'
    ),
    port: 'web 容器 80 → 宿主仅回环 3610，api 仅内网 3601，db MySQL 仅内网，宿主 Nginx 对外 80',
    url: 'http://chat.gouxinjie.com',
    covers: [
      '/images/project-cover/deepxinjie-v2.png',
      '/images/project-cover/deepxinjie-1-v2.png',
      '/images/project-cover/deepxinjie-2-v2.png'
    ],
    techStackBrief: L(
      'React 19、Vite 8、TypeScript 前端、Zustand 5、Radix UI、FastAPI、MySQL 8、OpenAI SDK（DeepSeek 兼容）、IndexedDB 本地缓存、Docker Compose 部署',
      'React 19, Vite 8, TypeScript frontend, Zustand 5, Radix UI, FastAPI, MySQL 8, OpenAI SDK (DeepSeek compatible), IndexedDB local cache, Docker Compose deployment'
    ),
    techStackDetail: [
      { category: L('前端框架', 'Frontend'), tech: L('React 19 + Vite 8 + TypeScript 5（React Router 7）', 'React 19 + Vite 8 + TypeScript 5 (React Router 7)') },
      { category: L('状态管理', 'State Management'), tech: L('Zustand 5（persist 中间件持久化偏好，authStore / sessionStore / themeStore）', 'Zustand 5 (persist middleware for preferences; authStore / sessionStore / themeStore)') },
      { category: L('UI 组件', 'UI Components'), tech: L('Radix UI（dialog / dropdown-menu / toast / tooltip）+ framer-motion 动画', 'Radix UI (dialog / dropdown-menu / toast / tooltip) + framer-motion animations') },
      { category: L('样式', 'Styling'), tech: L('SCSS（Sass）+ CSS Modules 局部作用域，全局变量 variables.scss / mixins.scss', 'SCSS (Sass) + CSS Modules scoped styles, global variables.scss / mixins.scss') },
      { category: L('内容渲染', 'Content Rendering'), tech: L('react-markdown + remark-gfm + remark-math + rehype-highlight + rehype-katex + mermaid 图表', 'react-markdown + remark-gfm + remark-math + rehype-highlight + rehype-katex + mermaid') },
      { category: L('流式聊天', 'Streaming'), tech: L('fetch + POST 手动解析 SSE 分片，支持中断与 401 自动刷新重放', 'fetch + POST manual SSE parsing, supports interruption and 401 auto-refresh replay') },
      { category: L('本地缓存', 'Local Cache'), tech: L('IndexedDB（deepxinjie_cache：messages / sessions / drafts 三级缓存，按 user_id 命名空间隔离）', 'IndexedDB (deepxinjie_cache: messages / sessions / drafts, isolated per user_id)') },
      { category: L('后端框架', 'Backend'), tech: L('FastAPI + Uvicorn + MySQL 8（mysql-connector-python 参数化查询）', 'FastAPI + Uvicorn + MySQL 8 (mysql-connector-python parameterized queries)') },
      { category: L('模型接入', 'Model Integration'), tech: L('OpenAI Python SDK（DeepSeek 兼容，流式 + 非流式；深度思考 deepseek-v4-flash + thinking）', 'OpenAI Python SDK (DeepSeek compatible, streaming + non-streaming; deep thinking via deepseek-v4-flash + thinking)') },
      { category: L('鉴权', 'Auth'), tech: L('pyjwt（Access + Refresh Token）+ passlib[bcrypt]（bcrypt==4.0.1）+ CSRF Token，刷新/CSRF 仅以哈希入库', 'pyjwt (Access + Refresh Token) + passlib[bcrypt] (bcrypt==4.0.1) + CSRF Token, refresh/CSRF stored hashed only') },
      { category: L('联网搜索', 'Web Search'), tech: L('requests + xmltodict（多查询并发 + 网页正文摘要并发抓取，降低首字延迟）', 'requests + xmltodict (parallel queries + concurrent page content summarization)') },
      { category: L('容器编排', 'Orchestration'), tech: L('Docker + Docker Compose（三容器 bridge 网络：db + api + web，MySQL 数据卷持久化）', 'Docker + Docker Compose (three-container bridge network: db + api + web, MySQL volume)') },
      { category: L('反向代理', 'Reverse Proxy'), tech: L('Nginx（宿主 80 分流，关闭缓冲保证流式逐块透传 + 前端容器 nginx 托管并反代 /api）', 'Nginx (host 80 routing with buffering off for streaming + frontend container nginx serves and proxies /api)') },
      { category: L('镜像仓库', 'Registry'), tech: L('阿里云 ACR 个人实例（gouxinjie 命名空间，commit sha + latest 标签）', 'Alibaba Cloud ACR (gouxinjie namespace, commit sha + latest tags)') },
      { category: L('部署', 'Deployment'), tech: L('阿里云 ECS', 'Alibaba Cloud ECS') },
      { category: L('CI/CD', 'CI/CD'), tech: L('GitHub Actions（镜像构建 + SCP 编排文件同步 + compose 滚动更新 + 健康检查）', 'GitHub Actions (image build + SCP orchestration sync + compose rolling update + health check)') },
      { category: L('代码质量', 'Code Quality'), tech: L('ESLint 9 + typescript-eslint + react-hooks（strict 模式，零错误要求）', 'ESLint 9 + typescript-eslint + react-hooks (strict mode, zero-error required)') },
      { category: L('包管理', 'Package Manager'), tech: L('npm', 'npm') }
    ]
  },
  {
    id: 'xuanji',
    title: '玄玑历',
    category: L('平台', 'Platform'),
    tags: ['React 19', 'Three.js', 'WebGL'],
    featured: true,
    order: 3.3,
    brief: L('融合三维浑天仪星盘的移动端黄历应用', 'A mobile almanac app with a 3D armillary star chart'),
    description: L(
      '一款以中国传统历法为核心、融合三维星盘视觉的移动端黄历应用。首页用可拖拽的 WebGL 浑天仪星盘呈现天体与节气的空间关系，支持左右滑动或拖拽星盘切换日期；提供黄历宜忌与吉神凶煞、二十四节气与七十二候、二十八宿值日星宿详解、按事项检索未来 30/60/90 天吉日的择吉评分，以及四柱八字排盘——从看今日、查节气、识星宿到择吉日、排八字，形成完整闭环。',
      'A mobile almanac app built around traditional Chinese calendrics with a 3D star-chart visual. The home page renders a draggable WebGL armillary sphere showing how celestial bodies and solar terms relate in space, and dates can be switched by swiping or dragging the dial. It covers daily almanac do/don\'t with auspicious and inauspicious deities, the 24 solar terms with their 72 pentads, daily-duty stars of the 28 lunar mansions, auspicious-day scoring for chosen activities across 30/60/90-day windows, and Four Pillars (BaZi) charting, a full loop from today\'s almanac to term lookup, mansion reading, date selection and birth chart.'
    ),
    repoUrl: 'https://github.com/gouxinjie/xuanji-almanac',
    deployPath: '/var/www/xuanji-almanac/dist',
    startMode: L(
      'Vite 构建为纯静态产物，nginx 直接托管 `dist/`（服务器不跑 Node、不放源码），GitHub Actions 构建后 rsync 上传到 ECS 并 reload nginx',
      'Vite builds a pure static bundle; nginx serves `dist/` directly (no Node process, no source on the server). GitHub Actions builds, rsyncs to ECS, then reloads nginx.'
    ),
    status: '正常运行',
    remark: L(
      'GitHub Actions 自动部署，push main 触发 `npm ci` → `oxlint` → `tsc -b && vite build` → rsync `dist/` 到 ECS → scp nginx 配置 → `nginx -t && systemctl reload nginx` → curl 校验首页与 `/xiu`；同一时间只允许一次发布',
      'Automated deployment via GitHub Actions: push to main triggers `npm ci` -> `oxlint` -> `tsc -b && vite build` -> rsync `dist/` to ECS -> scp nginx config -> `nginx -t && systemctl reload nginx` -> curl checks on the home page and `/xiu`; only one deploy runs at a time.'
    ),
    port: 'Nginx 监听 80 端口直接托管静态产物（未启用 HTTPS）；本地 dev / preview 固定 3900',
    url: 'http://xuanji.gouxinjie.com',
    covers: [
      // 使用说明同 prompt 条目：换图后重命名文件并同步改这里，避免浏览器/CDN 命中旧缓存
      '/images/project-cover/xuanji-v1.jpg',
      '/images/project-cover/xuanji-1-v1.jpg',
      '/images/project-cover/xuanji-2-v1.jpg',
      '/images/project-cover/xuanji-3-v1.jpg',
      '/images/project-cover/xuanji-4-v1.jpg',
      '/images/project-cover/xuanji-5-v1.jpg',
    ],
    techStackBrief: L(
      'React 19、TypeScript、Vite 8、Three.js、Zustand 5、Tailwind CSS 4',
      'React 19, TypeScript, Vite 8, Three.js, Zustand 5, Tailwind CSS 4'
    ),
    techStackDetail: [
      { category: L('框架', 'Framework'), tech: L('React 19 + TypeScript', 'React 19 + TypeScript') },
      { category: L('构建', 'Build'), tech: L('Vite 8（`base: \'./\'`，可直接静态部署）', 'Vite 8 (`base: \'./\'`, deployable as a static site') },
      { category: L('路由', 'Routing'), tech: L('React Router 7', 'React Router 7') },
      { category: L('状态管理', 'State Management'), tech: L('Zustand 5', 'Zustand 5') },
      { category: L('三维渲染', '3D Rendering'), tech: L('Three.js + @react-three/fiber', 'Three.js + @react-three/fiber') },
      { category: L('动画', 'Animation'), tech: L('Framer Motion', 'Framer Motion') },
      { category: L('历法计算', 'Calendrics'), tech: L('lunar-javascript（干支、农历、宜忌、神煞、纳音、十神、星宿）', 'lunar-javascript (Ganzhi, lunar date, do/don\'t, deities, Nayin, Ten Gods, lunar mansions)') },
      { category: L('样式', 'Styling'), tech: L('Tailwind CSS 4', 'Tailwind CSS 4') },
      { category: L('代码检查', 'Linting'), tech: L('Oxlint', 'Oxlint') },
      { category: L('CI/CD', 'CI/CD'), tech: L('GitHub Actions（ECS 自动部署）', 'GitHub Actions (ECS auto-deploy)') },
      { category: L('部署', 'Deployment'), tech: L('阿里云 ECS + nginx 静态托管（80 端口）', 'Alibaba Cloud ECS + nginx static hosting (port 80)') },
      { category: L('代码托管', 'Code Hosting'), tech: L('GitHub + Gitee', 'GitHub + Gitee') },
    ]
  },

  {
    id: 'weekly',
    title: 'weekly',
    category: L('应用', 'Application'),
    tags: ['React', 'Fastify', 'SQLite'],
    featured: true,
    order: 3.4,
    brief: L('以周为单位的工作记录工具', 'A week-based work logging tool'),
    description: L(
      '一个多用户的周工作记录工具，由三个互相独立、可单独使用的模块组成：周报按 ISO 周组织，左侧「年 > 月 > 周」三层时间轴固定从 2026 年第 1 周开始，一周一篇、自动保存、Markdown 编辑 / 预览双模式、状态角标区分已写与未写，模板按需注入不自动填充；待办是单一清单加状态分组（置顶 / 未完成 / 已完成），条目可标记所属周并出现在该周周报右栏，四选一筛选带计数；便签是纯文本碎片墙，多列瀑布流随窗口自适应，卡内直接编辑、三种纸色、置顶优先。每个账号的周报、待办、便签按 user_id 完全隔离，另有浅色 / 暖纸 / 深色三套主题、修改密码与一键登出所有设备；仅提供桌面端布局',
      'A multi-user weekly work logging tool made of three independent, individually usable modules: Weekly reports organized by ISO week, with a "year > month > week" three-level timeline anchored permanently at ISO week 1 of 2026 — one entry per week, auto-save, Markdown edit/preview modes and a written/unwritten badge, with a template injected on demand rather than automatically; a single Todo list with status grouping (pinned / active / done) whose items can be tagged to a week and surface in that week\'s sidebar, plus four-way filtering with counts; and Notes, a plain-text fragment wall with a multi-column masonry layout that adapts to window width, inline editing, three paper colors and pinning. Every account\'s reports, todos and notes are fully isolated by user_id. Also includes three themes (light / paper / dark), password change and sign-out-all-devices. Desktop layout only.'
    ),
    repoUrl: 'https://github.com/gouxinjie/weekly',
    deployPath: '/var/www/weekly（web/dist 由宿主 Nginx 静态托管 + server/dist 由 pm2 以 node dist/index.js 启动；SQLite 唯一数据源位于 data/weekly.db，VACUUM INTO 快照落在 backup/，发布包保留于 releases/ 最近 5 个）',
    startMode: L(
      'pm2 守护 Node 后端（进程名 weekly，fork 单实例，仅监听 127.0.0.1:3701）+ 宿主 Nginx 对外 80，托管前端静态产物并把 /api 反代到内网端口；GitHub Actions 自动构建与发布。本地开发根目录 start.ps1 一键启动（前端 3700 / 后端 3701，开发态 Vite 代理 /api 所以同源无 CORS）',
      'Node backend daemonized by pm2 (process name weekly, single fork instance, listening only on 127.0.0.1:3701) + host Nginx on port 80 serving the static frontend and reverse-proxying /api to the internal port; build and release automated by GitHub Actions. Local dev: start.ps1 at the repo root for one-click startup (frontend 3700 / backend 3701; in dev Vite proxies /api so it stays same-origin with no CORS).'
    ),
    status: '正常运行',
    remark: L(
      'GitHub Actions 自动部署：push main 触发构建（前端 tsc --noEmit + vite build，后端 tsc）→ 打包含 web/dist、server/dist 与两份 package*.json → scp 上传产物与 deploy/ 脚本 → SSH 执行 release.sh（发布前 VACUUM INTO 备份 → 暂存旧产物供回滚 → 解包 → package-lock 变化时才 npm ci --omit=dev，原生模块须在目标机编译 → pm2 startOrReload → curl /api/health 健康检查，失败自动回滚并以非 0 退出）→ 公网验证首页与 /api/health。CI 不传源码、不传 node_modules、不传 .env，也不改 Nginx 配置；数据库另有 cron 每日 3 点备份，保留 30 天',
      'Automated deployment via GitHub Actions: push to main triggers the build (frontend tsc --noEmit + vite build, backend tsc) -> package web/dist, server/dist and both package*.json -> scp the artifacts and deploy/ scripts -> run release.sh over SSH (pre-release VACUUM INTO backup -> stash previous artifacts for rollback -> unpack -> npm ci --omit=dev only when package-lock changed, native modules must be built on the target machine -> pm2 startOrReload -> curl /api/health health check, auto-rollback with a non-zero exit on failure) -> public verification of the homepage and /api/health. CI ships no source, no node_modules and no .env, and never touches the Nginx config; the database is additionally backed up daily at 3 AM by cron with 30-day retention.'
    ),
    port: '宿主 Nginx 对外 80（weekly.gouxinjie.com），/api 反代到 127.0.0.1:3701；Node 仅回环监听、公网不可达，安全组只放行 22 / 80；本地开发前端 3700 / 后端 3701',
    url: 'http://weekly.gouxinjie.com',
    covers: [
      '/images/project-cover/weekly.png',
      '/images/project-cover/weekly-1.png',
      '/images/project-cover/weekly-2.png'
    ],
    techStackBrief: L(
      'React 19、Vite 8、TypeScript 5.9、React Router 7、TipTap 3、markdown-it 15、CSS Modules + SCSS（三套主题）、dayjs（isoWeek）、Fastify 5、SQLite（better-sqlite3 WAL + 手写 SQL）、argon2、pm2、Nginx、GitHub Actions',
      'React 19, Vite 8, TypeScript 5.9, React Router 7, TipTap 3, markdown-it 15, CSS Modules + SCSS (three themes), dayjs (isoWeek), Fastify 5, SQLite (better-sqlite3 WAL + hand-written SQL), argon2, pm2, Nginx, GitHub Actions'
    ),
    techStackDetail: [
      { category: L('前端框架', 'Frontend'), tech: L('React 19 + Vite 8 + TypeScript 5.9（React Router 7，函数组件 + Hooks）', 'React 19 + Vite 8 + TypeScript 5.9 (React Router 7, function components + Hooks)') },
      { category: L('状态管理', 'State Management'), tech: L('不引入状态库，useState + Context（ThemeContext 往根元素写 data-theme）；主题等偏好仅存 localStorage，不进服务端', 'No state library: useState + Context (ThemeContext writes data-theme on the root element); preferences such as theme live only in localStorage, never on the server') },
      { category: L('Markdown 编辑', 'Markdown Editing'), tech: L('TipTap 3（含 @tiptap/markdown、表格、列表扩展）所见即所得，底层仍以 Markdown 存储', 'TipTap 3 (with @tiptap/markdown, table and list extensions) WYSIWYG, still stored as Markdown underneath') },
      { category: L('Markdown 渲染', 'Markdown Rendering'), tech: L('markdown-it 15，固定 html: false 转义原始 HTML，React 侧不使用 dangerouslySetInnerHTML（防存储型 XSS）', 'markdown-it 15 with html: false to escape raw HTML; no dangerouslySetInnerHTML on the React side (stored-XSS defence)') },
      { category: L('样式', 'Styling'), tech: L('SCSS（Sass）+ CSS Modules 局部作用域，设计变量集中在 variables.scss，data-theme 驱动 light / paper / dark 三套主题', 'SCSS (Sass) + CSS Modules scoped styles; design tokens centralized in variables.scss, with data-theme driving the light / paper / dark themes') },
      { category: L('日期处理', 'Date Handling'), tech: L('dayjs + isoWeek 插件，ISO 年与周次计算；起点固定 2026、周次上限 53，服务端强制校验', 'dayjs + isoWeek plugin for ISO year/week math; start year fixed at 2026 and max week 53, enforced server-side') },
      { category: L('数据请求', 'Data Fetching'), tech: L('原生 fetch + 薄封装（无 axios / react-query），前后端同源携带 HttpOnly Cookie', 'Native fetch + a thin wrapper (no axios / react-query); same-origin with HttpOnly cookie auth') },
      { category: L('后端框架', 'Backend'), tech: L('Fastify 5 + @fastify/cookie（分层：routes 只做参数校验，SQL 全部集中在 db/）', 'Fastify 5 + @fastify/cookie (layered: routes only validate input, all SQL lives in db/)') },
      { category: L('数据库', 'Database'), tech: L('SQLite（better-sqlite3 12，WAL 模式 + 外键开启）+ 手写 SQL，每条查询强制带 user_id，写操作以 changes > 0 判定', 'SQLite (better-sqlite3 12, WAL mode + foreign keys on) + hand-written SQL; every query is scoped by user_id and writes are validated with changes > 0') },
      { category: L('鉴权', 'Auth'), tech: L('argon2 密码哈希 + 自建 session 表；HttpOnly + SameSite=Strict Cookie（30 天）；登录 / 注册按 IP 与失败次数限流', 'argon2 password hashing + a self-managed session table; HttpOnly + SameSite=Strict cookie (30 days); login/registration rate-limited by IP and failure count') },
      { category: L('代码质量', 'Code Quality'), tech: L('ESLint 9 + typescript-eslint + react-hooks / react（strict，禁用 any）；后端用 node --test 跑跨用户访问隔离测试', 'ESLint 9 + typescript-eslint + react-hooks / react (strict, any banned); backend runs cross-user isolation tests via node --test') },
      { category: L('进程守护', 'Process Manager'), tech: L('pm2（ecosystem.config.cjs，进程名 weekly，fork 单实例 —— SQLite 是单写者，不可 cluster）', 'pm2 (ecosystem.config.cjs, process name weekly, single fork instance — SQLite is single-writer, clustering is not allowed)') },
      { category: L('反向代理', 'Reverse Proxy'), tech: L('Nginx（托管 web/dist 并回退 SPA 路由，/api 反代到 127.0.0.1:3701，透传 X-Real-IP 保证限流按真实 IP 生效）', 'Nginx (serves web/dist with SPA fallback, reverse-proxies /api to 127.0.0.1:3701, forwards X-Real-IP so rate limiting sees the real client IP)') },
      { category: L('数据备份', 'Backup'), tech: L('由 better-sqlite3 执行 VACUUM INTO 生成一致性快照（不用系统 sqlite3 CLI），cron 每日 3 点 + 每次发布前各一次，保留 30 天', 'Consistent snapshots via VACUUM INTO executed by better-sqlite3 (not the system sqlite3 CLI), daily at 3 AM by cron plus one before every release, 30-day retention') },
      { category: L('CI/CD', 'CI/CD'), tech: L('GitHub Actions（构建产物 → 打包上传 → release.sh 解包与 pm2 重载 → 健康检查，失败自动回滚）', 'GitHub Actions (build -> package and upload -> release.sh unpacks and reloads pm2 -> health check with automatic rollback on failure)') },
      { category: L('部署', 'Deployment'), tech: L('阿里云 ECS（单体形态：Nginx 托管静态产物 + Node 回环监听，安全组仅放行 22 / 80）', 'Alibaba Cloud ECS (single-node: Nginx serves statics, Node binds to loopback; security group allows only 22 / 80)') },
      { category: L('包管理', 'Package Manager'), tech: L('npm', 'npm') }
    ]
  },


  {
    id: 'ai-toolkit-map',
    title: 'AI 工具全景图',
    category: L('平台', 'Platform'),
    tags: ['HTML', 'CSS', 'JavaScript', '原生前端', 'JSON 数据驱动', 'Nginx'],
    featured: true,
    order: 3.5,
    brief: L('AI 工具全景交互地图', 'Interactive AI Toolkit Map'),
    description: L(
      '一张覆盖 8 大板块、30+ 款 AI 工具的交互式全景地图：从编程助手（Claude Code / Cursor）、办公智能体（Coze / Dify）、智能体框架（OpenClaw / Hermes）、图像生成、视频生成、语音处理，到主流大模型与插件生态。每款工具按「介绍 → 配置 / 使用指导 → 实战案例」三段式拆解，并附带选型决策表、六维能力排行、MCP / Skills 双 TOP 10 清单与完整能力栈架构图。纯前端单页应用，无需构建、无需后端，所有数据集中在 JSON 节点中驱动渲染。',
      'An interactive panorama map covering 8 sections and 30+ AI tools: from coding assistants (Claude Code / Cursor), office agents (Coze / Dify), agent frameworks (OpenClaw / Hermes), image generation, video generation, voice processing, to mainstream LLMs and plugin ecosystems. Each tool is broken down in a three-part format: intro -> configuration/usage guide -> real-world case. It includes selection decision tables, six-dimensional capability rankings, dual TOP 10 lists for MCP/Skills, and a complete capability-stack architecture diagram. A pure-frontend single-page app, no build required, no backend, all data rendered from a centralized JSON node.'
    ),
    repoUrl: 'https://github.com/gouxinjie/ai-toolkit-map',
    deployPath: '/var/www/ai-toolkit-map',
    startMode: L(
      '纯静态站点，GitHub Actions 推送后由 ECS 的 Nginx 直接托管静态文件',
      'Pure static site, hosted directly by Nginx on ECS after GitHub Actions pushes the code.'
    ),
    status: '正常运行',
    remark: L(
      'GitHub Actions 自动部署，push master 触发 → SSH 同步代码到 ECS /var/www/ai-toolkit-map → Nginx 直接服务静态文件（server_name 与其它项目共存隔离）',
      'Automated deployment via GitHub Actions: push to master triggers SSH sync of code to ECS /var/www/ai-toolkit-map -> Nginx serves static files directly (isolated from other projects by server_name).'
    ),
    port: 'Nginx 监听 80 端口，按 server_name 区分域名（HTTP 80）',
    url: 'http://aihot.gouxinjie.com',
    covers: ['/images/project-cover/ai-toolkit-map.png', '/images/project-cover/ai-toolkit-map-1.png', '/images/project-cover/ai-toolkit-map-2.png', '/images/project-cover/ai-toolkit-map-3.png'],
    techStackBrief: L(
      '原生 HTML / CSS / JavaScript、JSON 数据驱动渲染、响应式布局、双主题切换、GitHub Actions + Nginx 部署',
      'Vanilla HTML / CSS / JavaScript, JSON data-driven rendering, responsive layout, dual theme toggle, GitHub Actions + Nginx deployment'
    ),
    techStackDetail: [
      { category: L('框架', 'Framework'), tech: L('零框架纯原生（HTML / CSS / JS 单页应用，无需构建）', 'Zero-framework vanilla (HTML / CSS / JS single-page app, no build required)') },
      { category: L('样式', 'Styling'), tech: L('原生 CSS 变量 + [data-theme="dark"] 双主题切换，响应式 Grid 布局', 'Native CSS variables + [data-theme="dark"] dual theme toggle, responsive grid layout') },
      { category: L('数据驱动', 'Data-driven'), tech: L('所有工具数据集中在 script type="application/json" 的 yb-data 节点，与 aihot_data.json 双副本维护', 'All tool data centralized in a yb-data JSON node within script type="application/json", dual-maintained with aihot_data.json') },
      { category: L('可视化', 'Visualization'), tech: L('六维能力排行榜、MCP / Skills 双 TOP 10、能力栈 L0-L4 分层架构图', 'Six-dimensional capability rankings, dual TOP 10 lists for MCP/Skills, L0-L4 layered capability-stack architecture diagram') },
      { category: L('交互', 'Interaction'), tech: L('命令一键复制、实时搜索（/ 聚焦 + Esc 退出）、板块全部展开 / 折叠、滚动渐入动画、阅读进度条', 'One-click command copy, real-time search (/ to focus + Esc to exit), per-section expand/collapse all, scroll-in animations, reading progress bar') },
      { category: L('动效与无障碍', 'A11y'), tech: L('prefers-reduced-motion 减弱动画支持、返回顶部按钮、移动端侧边栏抽屉导航', 'prefers-reduced-motion support, back-to-top button, mobile sidebar drawer navigation') },
      { category: L('图标与字体', 'Icons & Fonts'), tech: L('Inter + JetBrains Mono（Google Fonts 外链，无其它外部依赖）', 'Inter + JetBrains Mono (Google Fonts external link, no other external dependencies)') },
      { category: L('部署', 'Deployment'), tech: L('阿里云 ECS + Nginx 静态托管（HTTP 80，server_name 多站点隔离）', 'Alibaba Cloud ECS + Nginx static hosting (HTTP 80, server_name multi-site isolation)') },
      { category: L('CI/CD', 'CI/CD'), tech: L('GitHub Actions（push master → SSH 同步代码到 ECS）', 'GitHub Actions (push master -> SSH sync code to ECS)') }
    ]
  },
  {
    "id": "kaomoji",
    "title": "颜文字图鉴",
    "category": {
      "zh": "平台",
      "en": "Platform"
    },
    "tags": ["HTML", "CSS", "JavaScript", "原生前端", "JS 数据驱动", "Nginx"],
    "featured": true,
    "order": 3.6,
    "brief": {
      "zh": "颜文字 / Emoji 一键复制收藏站",
      "en": "Kaomoji / Emoji Copy-Paste Gallery"
    },
    "description": {
      "zh": "一个覆盖 6 大板块、131 个分类、2341 个精选条目的纯静态中文表达符号收藏站：颜文字（51 大类 534 个）、Emoji 图标（15 大类 484 个）、特殊符号（18 大类 281 个）、汉字部首（康熙字典 214 部首）、花字变体（20 大类 674 个）、装饰长串（10 大类 154 个）。所有内容均为 Unicode 文本字符，点击一键复制到剪贴板并伴以 Toast 提示。支持顶部 Tab 一键切换、实时搜索、侧边栏多选分类筛选、超过 5 条自动折叠「查看更多」、移动端抽屉式筛选与响应式自适应。纯前端单页应用，数据集中在 data/ 下 6 个独立数据源中驱动渲染，无需构建、无需后端，双击即可打开。",
      "en": "A pure-static Chinese expression-symbol collection site covering 6 sections, 131 categories, and 2341 curated items: kaomoji (51 categories, 534 items), Emoji icons (15 categories, 484 items), special symbols (18 categories, 281 items), Chinese radicals (214 Kangxi radicals), fancy-letter variants (20 categories, 674 items), and decorative strings (10 categories, 154 items). All content is Unicode text; click once to copy to clipboard with a Toast hint. Supports one-click top-tab switching, real-time search, multi-select sidebar category filtering, auto-collapse with \"view more\" for categories over 5 items, mobile drawer filtering, and responsive layout. A pure-frontend single-page app, data rendered from 6 independent data sources under data/, no build required, no backend, double-click to open."
    },
    "repoUrl": "https://github.com/gouxinjie/kaomoji",
    "deployPath": "/var/www/kaomoji",
    "startMode": {
      "zh": "纯静态站点，GitHub Actions 推送后由 ECS 的 Nginx 直接托管静态文件；本地可直接双击 index.html 或运行 start.ps1 预览",
      "en": "Pure static site, hosted directly by Nginx on ECS after GitHub Actions pushes the code; locally double-click index.html or run start.ps1 to preview."
    },
    "status": "正常运行",
    "remark": {
      "zh": "GitHub Actions 自动部署，push master 触发 → SSH 同步代码到 ECS /var/www/kaomoji → Nginx 直接服务静态文件（server_name 与其它项目共存隔离）；亦部署到 Gitee Pages 与 GitHub Pages",
      "en": "Automated deployment via GitHub Actions: push to master triggers SSH sync of code to ECS /var/www/kaomoji -> Nginx serves static files directly (isolated from other projects by server_name); also deployed to Gitee Pages and GitHub Pages."
    },
    "port": "Nginx 监听 80 端口，按 server_name 区分域名（HTTP 80）；本地预览默认 8000",
    "url": "http://kaomoji.gouxinjie.com",
    "covers": [
      "/images/project-cover/kaomoji.png",
      "/images/project-cover/kaomoji-1.png",
      "/images/project-cover/kaomoji-2.png",
      "/images/project-cover/kaomoji-3.png"
    ],
    "techStackBrief": {
      "zh": "原生 HTML / CSS / JavaScript、JS 数据源驱动渲染、响应式布局、零依赖免构建、GitHub Actions + Nginx 部署",
      "en": "Vanilla HTML / CSS / JavaScript, JS data-source driven rendering, responsive layout, zero-dependency no-build, GitHub Actions + Nginx deployment"
    },
    "techStackDetail": [
      { "category": { "zh": "框架", "en": "Framework" }, "tech": { "zh": "零框架纯原生（HTML / CSS / JS 单页应用，无需构建）", "en": "Zero-framework vanilla (HTML / CSS / JS single-page app, no build required)" } },
      { "category": { "zh": "样式", "en": "Styling" }, "tech": { "zh": "原生 CSS，卡片式 Grid 布局，卡片交错渐入动效", "en": "Native CSS, card-based grid layout, staggered card fade-in animations" } },
      { "category": { "zh": "数据驱动", "en": "Data-driven" }, "tech": { "zh": "所有内容数据集中在 data/ 下 6 个独立数据源（window.KAOMOJI_* 全局对象），纯 JS 驱动渲染", "en": "All content data centralized in 6 independent data sources under data/ (window.KAOMOJI_* global objects), pure JS-driven rendering" } },
      { "category": { "zh": "交互", "en": "Interaction" }, "tech": { "zh": "一键复制到剪贴板 + Toast 提示、实时搜索、侧边栏多选分类筛选、超过 5 条自动折叠「查看更多」", "en": "One-click copy to clipboard + Toast hint, real-time search, multi-select sidebar category filter, auto-collapse \"view more\" for categories over 5 items" } },
      { "category": { "zh": "动效与无障碍", "en": "A11y" }, "tech": { "zh": "移动端抽屉式筛选、响应式自适应、交互 aria 语义标注", "en": "Mobile drawer filter, responsive adaptation, aria semantics for interactions" } },
      { "category": { "zh": "图标与字体", "en": "Icons & Fonts" }, "tech": { "zh": "内联 favicon.svg 矢量图标，系统字体栈（Segoe UI / PingFang SC / Microsoft YaHei），无外部依赖", "en": "Inline favicon.svg vector icon, system font stack (Segoe UI / PingFang SC / Microsoft YaHei), no external dependencies" } },
      { "category": { "zh": "部署", "en": "Deployment" }, "tech": { "zh": "阿里云 ECS + Nginx 静态托管（HTTP 80，server_name 多站点隔离）；另有 Gitee Pages / GitHub Pages 双静态部署", "en": "Alibaba Cloud ECS + Nginx static hosting (HTTP 80, server_name multi-site isolation); also Gitee Pages / GitHub Pages dual static deployment" } },
      { "category": { "zh": "CI/CD", "en": "CI/CD" }, "tech": { "zh": "GitHub Actions（push master → SSH 同步代码到 ECS）", "en": "GitHub Actions (push master -> SSH sync code to ECS)" } }
    ]
  }
  ,
  {
    id: 'archive',
    title: 'archive',
    category: L('应用', 'Application'),
    tags: ['Nuxt 4', 'Vue 3', 'SQLite'],
    featured: false,
    order: 4,
    brief: L('个人档案管理系统', 'Personal Archive Management System'),
    description: L(
      '一个本地优先的私人资料管理系统，集中保存和管理账号密码、文档资料、简历文件、图片、证件和学习资料。按用户账号隔离数据，面向个人长期沉淀工作记录、生活资料和数字资产。',
      'A local-first private document management system that centrally stores and manages account passwords, documents, resumes, images, IDs, and study materials. Data is isolated per user account, designed for long-term personal accumulation of work records, life assets, and digital belongings.'
    ),
    repoUrl: 'https://github.com/gouxinjie/archive',
    deployPath: '/var/www/archive',
    startMode: L(
      'Nuxt Nitro Node Server 生产模式，PM2 进程守护，Nginx 反向代理',
      'Nuxt Nitro Node Server in production mode, PM2 process guardian, Nginx reverse proxy.'
    ),
    status: '正常运行',
    remark: L(
      'GitHub Actions 自动部署，push main 触发 `npm run build` → SCP 上传 `.output` → ECS PM2 reload；生产访问链路为 公网 8081 → Nginx → 127.0.0.1:3000 → Nuxt/PM2',
      'Automated deployment via GitHub Actions: push to main triggers `npm run build` -> SCP upload `.output` -> ECS PM2 reload. Production path: public 8081 -> Nginx -> 127.0.0.1:3000 -> Nuxt/PM2.'
    ),
    port: '内部监听 3000，Nginx 对外暴露 8081',
    url: 'http://archive.gouxinjie.com',
    covers: ['/images/project-cover/archive.png', '/images/project-cover/archive-1.png', '/images/project-cover/archive-2.png', '/images/project-cover/archive-3.png'],
    techStackBrief: L(
      'Nuxt 4、Vue 3、TypeScript、SCSS、Element Plus、SQLite、better-sqlite3',
      'Nuxt 4, Vue 3, TypeScript, SCSS, Element Plus, SQLite, better-sqlite3'
    ),
    techStackDetail: [
      { category: L('框架', 'Framework'), tech: L('Nuxt 4 + Vue 3 + TypeScript', 'Nuxt 4 + Vue 3 + TypeScript') },
      { category: L('UI 组件库', 'UI Library'), tech: L('Element Plus + @element-plus/icons-vue', 'Element Plus + @element-plus/icons-vue') },
      { category: L('样式', 'Styling'), tech: L('SCSS（变量、Mixin、BEM 命名），Element Plus 主题', 'SCSS (variables, mixins, BEM naming), Element Plus theme') },
      { category: L('数据库', 'Database'), tech: L('SQLite + better-sqlite3（参数化查询，自动迁移）', 'SQLite + better-sqlite3 (parameterized queries, auto migration)') },
      { category: L('认证', 'Auth'), tech: L('Nuxt Session（签名 Cookie），bcryptjs 密码哈希', 'Nuxt Session (signed cookies), bcryptjs password hashing') },
      { category: L('文件存储', 'File Storage'), tech: L('本地 `uploads/` 目录 + `file_assets` 索引表，签名 Token 预览', 'Local `uploads/` dir + `file_assets` index table, signed-token preview') },
      { category: L('Markdown', 'Markdown'), tech: L('markdown-it（文档渲染）', 'markdown-it (document rendering)') },
      { category: L('代码质量', 'Code Quality'), tech: L('ESLint + vue-tsc + TypeScript Strict Mode', 'ESLint + vue-tsc + TypeScript Strict Mode') },
      { category: L('包管理', 'Package Manager'), tech: L('npm', 'npm') },
      { category: L('CI/CD', 'CI/CD'), tech: L('GitHub Actions（ECS 自动部署，构建 `.env.production` → SCP `.output` → PM2 reload）', 'GitHub Actions (ECS auto-deploy, build `.env.production` -> SCP `.output` -> PM2 reload)') },
      { category: L('部署', 'Deployment'), tech: L('阿里云 ECS + Nginx 反向代理 + PM2 进程管理', 'Alibaba Cloud ECS + Nginx reverse proxy + PM2 process manager') }
    ]
  },
  {
    id: 'genshin-map',
    title: '空荧酒馆原神地图',
    category: L('游戏工具', 'Game Tool'),
    tags: ['Preact', 'CanvasKit', 'TypeScript', '瓦片地图', '原神'],
    featured: true,
    order: 4.5,
    brief: L('基于 CanvasKit 的丝滑原神地图', 'A smooth CanvasKit-powered Genshin map'),
    description: L(
      '基于 Preact + CanvasKit（Skia）的高性能原神地图 Web 应用。用户可按地区切换地图、点选标记查看点位详情、标记/收藏点位并通过 localStorage 存档导入导出；移动端适配支持点按标记与抽屉侧滑。瓦片与地图数据来自第三方数据源（空荧酒馆），渲染层使用自研 Canvas 地图库，启动即用 splash 进度条避免白屏。',
      'A high-performance Genshin Impact map web app built with Preact + CanvasKit (Skia). Users can switch regions, tap markers to view point details, mark/favorite points with localStorage-backed import/export; mobile-friendly with tap markers and drawer slides. Tiles and map data come from a third-party source (Kongying Jiuguan); the render layer uses a self-built Canvas map library, with a splash progress bar to avoid white screens on startup.'
    ),
    repoUrl: 'https://github.com/qiuxiang/ky-genshin-map',
    deployPath: 'GitHub Pages 静态托管 + 腾讯云 COS（无 ECS 部署路径）',
    startMode: L(
      '纯静态站点由 GitHub Pages 托管，构建产物经脚本同步到腾讯云 COS；无 Node 常驻服务进程',
      'Pure static site hosted on GitHub Pages, build artifacts synced to Tencent Cloud COS via script; no long-running Node process.'
    ),
    status: '正常运行',
    remark: L(
      'GitHub Actions 自动部署：push main 触发 esbuild 构建 + uno 生成样式 → 产物上传 COS / 推 gh-pages → GitHub Pages 生效',
      'Automated deployment via GitHub Actions: push to main triggers esbuild build + uno CSS generation -> artifacts uploaded to COS / push gh-pages -> GitHub Pages live.'
    ),
    port: 'GitHub Pages 监听 80/443；COS 经 CDN 提供静态资源',
    url: 'http://yuanshen.gouxinjie.com',
    covers: [
      // 注意：封面图需自行准备并替换路径（如 genshin-map-v1.png），
      // 否则 CDN/浏览器会命中旧缓存；以下为占位路径
      '/images/project-cover/genshin-map.png',
      '/images/project-cover/genshin-map-1.png',
      '/images/project-cover/genshin-map-2.png',
    ],
    techStackBrief: L(
      'Preact 10、CanvasKit（Skia）、TypeScript、UnoCSS、esbuild',
      'Preact 10, CanvasKit (Skia), TypeScript, UnoCSS, esbuild'
    ),
    techStackDetail: [
      { category: L('框架', 'Framework'), tech: L('Preact 10 + TypeScript（以 react 包名引用，JSX react-jsx）', 'Preact 10 + TypeScript (aliased as react, JSX react-jsx)') },
      { category: L('地图渲染', 'Map Rendering'), tech: L('@canvaskit-map/core + @canvaskit-map/react（自研 Canvas 地图库）', '@canvaskit-map/core + @canvaskit-map/react (self-built Canvas map lib)') },
      { category: L('渲染引擎', 'Render Engine'), tech: L('canvaskit-wasm（Skia），wasm 从 cdnjs 加载', 'canvaskit-wasm (Skia), wasm loaded from cdnjs') },
      { category: L('状态管理', 'State'), tech: L('valtio（proxy / proxySet / ref）', 'valtio (proxy / proxySet / ref)') },
      { category: L('数据解析', 'Data Parsing'), tech: L('google-protobuf + fflate（gz 解压）', 'google-protobuf + fflate (gz decompress)') },
      { category: L('样式', 'Styling'), tech: L('UnoCSS（生成 dist/uno.css）', 'UnoCSS (generates dist/uno.css)') },
      { category: L('打包', 'Bundling'), tech: L('esbuild（自定义 build.ts 脚本）', 'esbuild (custom build.ts script)') },
      { category: L('资源', 'Assets'), tech: L('require 静态图片（esbuild file loader），图标统一 .png', 'require static images (esbuild file loader), icons with .png') },
      { category: L('部署', 'Deployment'), tech: L('GitHub Pages + 腾讯云 COS（CDN）', 'GitHub Pages + Tencent Cloud COS (CDN)') },
      { category: L('CI/CD', 'CI/CD'), tech: L('GitHub Actions（构建并同步产物）', 'GitHub Actions (build and sync artifacts)') },
    ]
  },
  {
    id: 'compress-imgs',
    title: 'compress-imgs',
    category: L('工具', 'Tool'),
    tags: ['FastAPI', 'Python', 'Pillow'],
    featured: false,
    order: 5,
    brief: L('在线图片压缩工具', 'Online Image Compression Tool'),
    description: L(
      '一个类似 TinyPNG 的在线图片无损压缩工具，支持 PNG、JPG、JPEG、WebP 格式。提供拖拽上传、点击选择、实时进度展示、单图下载和批量 ZIP 下载。优先使用 Tinify 云端 API 压缩，无 API Key 时回退到本地 Pillow 压缩。面向个人使用和轻量部署场景，不处理高并发。',
      'A TinyPNG-like online lossless image compression tool supporting PNG, JPG, JPEG, and WebP. Offers drag-and-drop upload, click-to-select, real-time progress, single-image download, and batch ZIP download. Prefers Tinify cloud API compression, falling back to local Pillow when no API key. Aimed at personal use and lightweight deployment, not high concurrency.'
    ),
    repoUrl: 'https://github.com/gouxinjie/compress-imgs',
    deployPath: '/var/www/compress-imgs',
    startMode: L(
      'Uvicorn ASGI Server 生产模式，systemd 进程守护',
      'Uvicorn ASGI Server in production mode, systemd process guardian.'
    ),
    status: '正常运行',
    remark: L(
      'GitHub Actions 自动部署，push main 触发 → rsync 上传源码到 ECS staging → deploy_on_ecs.sh 校验 venv、安装依赖、重启 systemd 服务、健康检查轮询；生产访问链路为用户直连 ECS 8000 端口',
      'Automated deployment via GitHub Actions: push to main triggers -> rsync upload source to ECS staging -> deploy_on_ecs.sh validates venv, installs deps, restarts systemd service, polls health check. Production path: user connects directly to ECS port 8000.'
    ),
    port: '内部监听 8000',
    url: 'http://compress-imgs.gouxinjie.com',
    covers: ['/images/project-cover/compress-imgs.png'],
    techStackBrief: L(
      'FastAPI、Jinja2、原生 JavaScript、CSS、Tinify、Pillow 双引擎压缩、本地文件存储',
      'FastAPI, Jinja2, vanilla JavaScript, CSS, Tinify, Pillow dual-engine compression, local file storage'
    ),
    techStackDetail: [
      { category: L('框架', 'Framework'), tech: L('FastAPI 0.115 + Uvicorn 0.34', 'FastAPI 0.115 + Uvicorn 0.34') },
      { category: L('模板引擎', 'Template Engine'), tech: L('Jinja2 3.1（前后端一体，不拆独立前端项目）', 'Jinja2 3.1 (full-stack, no separate frontend project)') },
      { category: L('前端', 'Frontend'), tech: L('原生 JavaScript + 纯 CSS，XMLHttpRequest 上传进度', 'Vanilla JavaScript + pure CSS, XMLHttpRequest upload progress') },
      { category: L('云端压缩', 'Cloud Compression'), tech: L('Tinify（TinyPNG API）', 'Tinify (TinyPNG API)') },
      { category: L('本地压缩', 'Local Compression'), tech: L('Pillow 11.2（JPEG quality=82 progressive, PNG compress_level=9, WebP quality=82 method=6）', 'Pillow 11.2 (JPEG quality=82 progressive, PNG compress_level=9, WebP quality=82 method=6)') },
      { category: L('文件存储', 'File Storage'), tech: L('本地 `work/tmp/runtime/` 目录，上传/压缩结果/ZIP/任务 JSON 分目录存放，30 分钟过期自动清理', 'Local `work/tmp/runtime/` dir; uploads/results/ZIP/task JSON stored separately; auto-cleaned after 30 min') },
      { category: L('API 设计', 'API Design'), tech: L('RESTful，`POST /api/compress` 创建任务 → `GET /api/tasks/{task_id}` 轮询状态', 'RESTful: `POST /api/compress` creates task -> `GET /api/tasks/{task_id}` polls status') },
      { category: L('状态管理', 'State Management'), tech: L('JSON 文件持久化任务状态，不接数据库', 'JSON file persists task state, no database') },
      { category: L('速率限制', 'Rate Limiting'), tech: L('简易滑动窗口限流器，默认每分钟 5 次请求', 'Simple sliding-window rate limiter, default 5 requests/min') },
      { category: L('数据模型', 'Data Model'), tech: L('Pydantic v2（TaskResponseSchema、TaskItemSchema、TaskSummarySchema）', 'Pydantic v2 (TaskResponseSchema, TaskItemSchema, TaskSummarySchema)') },
      { category: L('包管理', 'Package Manager'), tech: L('pip + requirements.txt', 'pip + requirements.txt') },
      { category: L('CI/CD', 'CI/CD'), tech: L('GitHub Actions（ECS 自动部署，校验 Secrets → rsync 同步 → deploy_on_ecs.sh 远程执行）', 'GitHub Actions (ECS auto-deploy, validate secrets -> rsync sync -> deploy_on_ecs.sh remote exec)') },
      { category: L('部署', 'Deployment'), tech: L('阿里云 ECS + systemd 进程守护', 'Alibaba Cloud ECS + systemd process guardian') }
    ]
  },
  {
    id: 'codeview',
    title: 'codeview',
    category: L('数据可视化', 'Data Visualization'),
    tags: ['React', 'Express', 'ECharts'],
    featured: true,
    order: 6,
    brief: L('GitHub 项目数据可视化看板', 'GitHub Project Data Visualization Dashboard'),
    description: L(
      '一个面向个人开发者的 GitHub 项目数据可视化产品，将分散的 GitHub 仓库数据同步到本地 SQLite 并沉淀为可持续查看的可视化经营面板。支持仓库列表与基础信息同步持久化、提交记录/语言分布/流量数据采集、活跃度趋势与热力图展示、技术栈标签分析、四维度项目评分、自动洞察卡片生成。前端经 Nginx 反向代理透传 `/api` 到 Express 后端，GitHub Token 加密存储并按配置定时增量同步。',
      'A GitHub project data visualization product for individual developers, syncing scattered GitHub repo data into local SQLite and turning it into a persistent, viewable visual dashboard. Supports repo list and basic info sync/persistence, commit/language-traffic collection, activity trends and heatmaps, tech-stack tag analysis, four-dimension project scoring, and auto insight cards. The frontend proxies `/api` to the Express backend via Nginx; GitHub Tokens are encrypted at rest and incrementally synced on a schedule.'
    ),
    repoUrl: 'https://github.com/gouxinjie/codeview',
    deployPath: '/var/www/codeview',
    startMode: L(
      'Docker Compose 编排（server + web + Nginx），GitHub Actions 构建镜像推送到阿里云 ACR 后远程 SSH 触发',
      'Docker Compose orchestration (server + web + Nginx); GitHub Actions builds images and pushes to Alibaba Cloud ACR, then triggers remote SSH.'
    ),
    status: '正常运行',
    remark: L(
      'GitHub Actions 自动部署，push main 触发 → 类型校验 → 构建 server/web 镜像 → 推送 ACR → SSH 解压发布包 → Docker Compose pull + up -d，自动保留最近 2 个版本；用户经 Nginx 反代访问 Express 后端',
      'Automated deployment via GitHub Actions: push to main triggers -> type check -> build server/web images -> push to ACR -> SSH extract release -> Docker Compose pull + up -d, keeping the last 2 versions. Users access the Express backend via Nginx reverse proxy.'
    ),
    port: '内部 node server 监听 3101，对外暴露81端口，通过nginx转发到本地80端口',
    url: 'http://codeview.gouxinjie.com/',
    covers: ['/images/project-cover/codeview.png', '/images/project-cover/codeview-1.png', '/images/project-cover/codeview-2.png', '/images/project-cover/codeview-3.png'],
    techStackBrief: L(
      'Node.js、Express、React、Vite、SQLite、ECharts、GitHub REST API 增量同步',
      'Node.js, Express, React, Vite, SQLite, ECharts, GitHub REST API incremental sync'
    ),
    techStackDetail: [
      { category: L('框架', 'Framework'), tech: L('前端 React 18 + Vite 6；后端 Express 4（Node.js + TypeScript）', 'Frontend React 18 + Vite 6; Backend Express 4 (Node.js + TypeScript)') },
      { category: L('语言', 'Language'), tech: L('TypeScript 5.8+（前端 ESNext Bundler 解析，后端 CommonJS）', 'TypeScript 5.8+ (frontend ESNext Bundler, backend CommonJS)') },
      { category: L('样式', 'Styling'), tech: L('SCSS（sass），BEM 语义化命名，全局变量/混入，禁止全局污染', 'SCSS (sass), BEM semantic naming, global variables/mixins, no global pollution') },
      { category: L('图表', 'Charts'), tech: L('ECharts 5.6 + echarts-for-react（热力图/柱状/饼图/雷达/趋势线）', 'ECharts 5.6 + echarts-for-react (heatmap/bar/pie/radar/trend)') },
      { category: L('路由', 'Routing'), tech: L('react-router-dom 7.6，HashRouter，7 个页面', 'react-router-dom 7.6, HashRouter, 7 pages') },
      { category: L('状态管理', 'State Management'), tech: L('Zustand 5.0（同步状态/仓库选择/错误跨组件共享）', 'Zustand 5.0 (sync state / repo selection / cross-component error sharing)') },
      { category: L('数据库', 'Database'), tech: L('better-sqlite3 11.8（SQLite，WAL 模式，外键约束，版本化迁移）', 'better-sqlite3 11.8 (SQLite, WAL mode, FK constraints, versioned migrations)') },
      { category: L('数据校验', 'Validation'), tech: L('Zod 3.24（环境变量 + 请求体/参数运行时校验）', 'Zod 3.24 (env vars + request body/params runtime validation)') },
      { category: L('云端数据', 'Cloud Data'), tech: L('GitHub REST API（仓库/提交/语言/流量/文件内容）', 'GitHub REST API (repos/commits/languages/traffic/file content)') },
      { category: L('Token 安全', 'Token Security'), tech: L('AES-256-CBC 加密存储 + CSRF Token 校验', 'AES-256-CBC encrypted storage + CSRF token validation') },
      { category: L('CORS', 'CORS'), tech: L('基于 WEB_ORIGIN 白名单动态校验，兼容 localhost/127.0.0.1', 'Dynamic WEB_ORIGIN whitelist validation, compatible with localhost/127.0.0.1') },
      { category: L('同步调度', 'Sync Scheduler'), tech: L('setTimeout 精确分钟级定时器（默认 720 分钟），全量/增量双模式', 'setTimeout precise minute-level timer (default 720 min), full/incremental dual mode') },
      { category: L('API 设计', 'API Design'), tech: L('RESTful，统一响应 `{ success, code, message, data }`', 'RESTful, unified response `{ success, code, message, data }`') },
      { category: L('包管理', 'Package Manager'), tech: L('npm workspaces monorepo（server + web 双子包）', 'npm workspaces monorepo (server + web sub-packages)') },
      { category: L('CI/CD', 'CI/CD'), tech: L('GitHub Actions（push main → typecheck → build → push ACR → SSH 远程 deploy）', 'GitHub Actions (push main -> typecheck -> build -> push ACR -> SSH remote deploy)') },
      { category: L('部署', 'Deployment'), tech: L('阿里云 ECS + Docker Compose（双容器，$CODEVIEW_HTTP_PORT 可配宿主机端口）', 'Alibaba Cloud ECS + Docker Compose (two containers, $CODEVIEW_HTTP_PORT configurable host port)') }
    ]
  },
  {
    id: 'flow-calendar',
    title: 'flow-calendar',
    category: L('应用', 'Application'),
    tags: ['Next.js', 'React 19', 'Prisma'],
    featured: false,
    order: 7,
    brief: L('月历生活记录工具（H5）', 'Monthly Calendar Life Journal (H5)'),
    description: L(
      '一个用来知道"之前做过什么"的记录与回顾工具——不做计划、不设 KPI，只是把已经发生过的生活清晰地留在月历上',
      'A journaling and review tool to remember what you have done before. No planning, no KPIs; it simply leaves life that has already happened clearly marked on a monthly calendar.'
    ),
    repoUrl: 'https://github.com/gouxinjie/flow-calendar',
    deployPath: '/var/www/flow-calendar/app（数据文件独立于 ../data/ 持久化）',
    startMode: L(
      'PM2 fork 单进程守护 → Nginx 反代到 127.0.0.1:3400，GitHub Actions 自动构建 rsync 同步',
      'PM2 fork single-process guardian -> Nginx reverse proxy to 127.0.0.1:3400; GitHub Actions auto-build and rsync sync.'
    ),
    status: '正常运行',
    remark: L(
      'GitHub Actions 自动部署，push main 触发 Next.js standalone 构建 → rsync 同步 → PM2 热重载（零停机）',
      'Automated deployment via GitHub Actions: push to main triggers Next.js standalone build -> rsync sync -> PM2 hot reload (zero downtime).'
    ),
    port: 'Next.js 监听 127.0.0.1:3400，Nginx 反代对外 80',
    url: 'http://flow-calendar.gouxinjie.com',
    covers: ['/images/project-cover/flow-calendar-v2.png', '/images/project-cover/flow-calendar-1-v2.png', '/images/project-cover/flow-calendar-2-v2.png'],
    techStackBrief: L(
      'Next.js、React 19、TypeScript、Prisma、SQLite、Tailwind CSS 4、SCSS',
      'Next.js, React 19, TypeScript, Prisma, SQLite, Tailwind CSS 4, SCSS'
    ),
    techStackDetail: [
      { category: L('框架', 'Framework'), tech: L('Next.js + React 19 + TypeScript', 'Next.js + React 19 + TypeScript') },
      { category: L('样式', 'Styling'), tech: L('Tailwind CSS 4 + SCSS，视觉关键词：清透/克制/呼吸感/留白', 'Tailwind CSS 4 + SCSS; visual keywords: airy / restrained / breathing room / whitespace') },
      { category: L('组件库', 'Component Library'), tech: L('antd-mobile 5 + Radix UI（Switch） + Phosphor Icons', 'antd-mobile 5 + Radix UI (Switch) + Phosphor Icons') },
      { category: L('状态管理', 'State Management'), tech: L('Zustand 5（跨组件共享）+ useState（局部状态）', 'Zustand 5 (cross-component sharing) + useState (local state)') },
      { category: L('数据库', 'Database'), tech: L('Prisma 5 + SQLite（可平滑迁移 PostgreSQL）', 'Prisma 5 + SQLite (smooth migration to PostgreSQL)') },
      { category: L('日期处理', 'Date Handling'), tech: L('dayjs + lunar-typescript（农历/节气）', 'dayjs + lunar-typescript (lunar calendar / solar terms)') },
      { category: L('客户端缓存', 'Client Cache'), tech: L('IndexedDB（最近访问缓存，非主数据源）', 'IndexedDB (recent-visit cache, not primary source)') },
      { category: L('代码质量', 'Code Quality'), tech: L('ESLint 9 + eslint-config-next', 'ESLint 9 + eslint-config-next') },
      { category: L('包管理', 'Package Manager'), tech: L('npm', 'npm') },
      { category: L('CI/CD', 'CI/CD'), tech: L('GitHub Actions（ECS 自动部署，rsync 同步）', 'GitHub Actions (ECS auto-deploy, rsync sync)') },
      { category: L('进程守护', 'Process Manager'), tech: L('PM2（fork 单实例，SQLite 不支持多进程写入）', 'PM2 (fork single instance; SQLite does not support multi-process writes)') },
      { category: L('反向代理', 'Reverse Proxy'), tech: L('Nginx（静态资源缓存 + 安全头 + WebSocket 支持）', 'Nginx (static cache + security headers + WebSocket support)') },
      { category: L('部署', 'Deployment'), tech: L('阿里云 ECS + Gitee 镜像仓库', 'Alibaba Cloud ECS + Gitee mirror repo') }
    ]
  },
  {
    id: 'weather-dashboard',
    title: 'weather-dashboard',
    category: L('数据可视化', 'Data Visualization'),
    tags: ['React', 'ECharts', 'Docker'],
    featured: false,
    order: 8,
    brief: L('城市天气可视化大屏平台', 'City Weather Visualization Dashboard Platform'),
    description: L(
      '一个用来"一眼看懂此刻城市天气"的聚合与展示工具——不做预测规划，只是把实时天气、空气质量、灾害预警、趋势与统计清晰地留在同一屏上',
      'An aggregation and display tool to understand a city current weather at a glance. No forecasting or planning, just showing real-time weather, air quality, disaster alerts, trends, and statistics clearly on one screen.'
    ),
    repoUrl: 'https://github.com/gouxinjie/weather-dashboard',
    deployPath: '/var/www/weather（数据库由 Docker Volume `weather-data` 持久化到容器内 /app/data/）',
    startMode: L(
      'Docker Compose 双容器（frontend + backend）→ 宿主 Nginx 反代到 127.0.0.1:3200，GitHub Actions 自动构建镜像同步',
      'Docker Compose two containers (frontend + backend) -> host Nginx reverse proxy to 127.0.0.1:3200; GitHub Actions auto-build and sync images.'
    ),
    status: '正常运行',
    remark: L(
      'GitHub Actions 自动部署，push main 触发 docker build 前端+后端镜像 → scp 上传 → ECS docker load + compose up -d（滚动替换）',
      'Automated deployment via GitHub Actions: push to main triggers docker build frontend+backend images -> scp upload -> ECS docker load + compose up -d (rolling replacement).'
    ),
    port: 'frontend 容器 80 → 宿主 3200，backend 仅内网 3201，宿主 Nginx 对外 80',
    url: 'http://weather.gouxinjie.com',
    covers: ['/images/project-cover/weather-dashboard.png'],
    techStackBrief: L(
      'React 18、Vite、TypeScript 前端、ECharts 图表、Node.js、Express、TypeScript 后端、SQLite、Docker Compose 部署',
      'React 18, Vite, TypeScript frontend, ECharts, Node.js, Express, TypeScript backend, SQLite, Docker Compose deployment'
    ),
    techStackDetail: [
      { category: L('前端框架', 'Frontend'), tech: L('React 18 + Vite + TypeScript', 'React 18 + Vite + TypeScript') },
      { category: L('路由', 'Routing'), tech: L('React Router 6', 'React Router 6') },
      { category: L('状态管理', 'State Management'), tech: L('Zustand 4（跨组件共享）+ useState（局部状态）', 'Zustand 4 (cross-component sharing) + useState (local state)') },
      { category: L('图表', 'Charts'), tech: L('ECharts 5', 'ECharts 5') },
      { category: L('样式', 'Styling'), tech: L('SCSS（语义化 className，BEM 规范）', 'SCSS (semantic className, BEM convention)') },
      { category: L('后端', 'Backend'), tech: L('Node.js + Express 4 + TypeScript', 'Node.js + Express 4 + TypeScript') },
      { category: L('数据库', 'Database'), tech: L('SQLite（better-sqlite3，WAL 模式）', 'SQLite (better-sqlite3, WAL mode)') },
      { category: L('数据源', 'Data Source'), tech: L('和风天气 QWeather API（后端集中转发与聚合，前端不直连）', 'QWeather API (backend centralized forwarding & aggregation, frontend not directly connected)') },
      { category: L('缓存', 'Cache'), tech: L('内存缓存 + SQLite 快照兜底（实时天气 10min / 趋势 30min / 预报 60min TTL）', 'In-memory cache + SQLite snapshot fallback (realtime 10min / trend 30min / forecast 60min TTL)') },
      { category: L('容器编排', 'Orchestration'), tech: L('Docker + Docker Compose（双容器 bridge 网络）', 'Docker + Docker Compose (two-container bridge network)') },
      { category: L('反向代理', 'Reverse Proxy'), tech: L('Nginx（宿主 80 分流 + 前端容器 Nginx 反代 /api）', 'Nginx (host 80 routing + frontend container Nginx proxies /api)') },
      { category: L('部署', 'Deployment'), tech: L('阿里云 ECS', 'Alibaba Cloud ECS') },
      { category: L('CI/CD', 'CI/CD'), tech: L('GitHub Actions（镜像构建 + SCP 同步 + compose 滚动更新）', 'GitHub Actions (image build + SCP sync + compose rolling update)') },
      { category: L('代码质量', 'Code Quality'), tech: L('ESLint 8 + @typescript-eslint / eslint-plugin-react', 'ESLint 8 + @typescript-eslint / eslint-plugin-react') },
      { category: L('包管理', 'Package Manager'), tech: L('npm', 'npm') }
    ]
  },

  {
    id: 'gouxinjie',
    title: 'gouxinjie',
    category: L('其他', 'Other'),
    tags: ['md'],
    featured: false,
    order: 9,
    brief: L('github的个人主页介绍页面', 'GitHub Personal Profile Page'),
    description: L(
      '这个项目是一个github的个人主页介绍页面，只有一个md，仓库命名需要和用户名保持一致且公开',
      'A GitHub personal profile README project, a single markdown file whose repo name must match the username and be public.'
    ),
    repoUrl: 'https://github.com/gouxinjie',
    deployPath: '',
    startMode: L('', ''),
    status: '正常运行',
    remark: L('', ''),
    port: '',
    url: 'https://github.com/gouxinjie',
    covers: [
      '/images/project-cover/gouxinjie.png',
      '/images/project-cover/gouxinjie-1.png'
    ],
    techStackBrief: L('md', 'Markdown'),
    techStackDetail: []
  },

  /**
   * 下面是未上线的项目
   */
  {
    id: 'it-project-console',
    title: 'IT-Project-Console',
    category: L('平台', 'Platform'),
    tags: ['React', 'FastAPI', 'MySQL', 'TypeScript', 'Ant Design'],
    featured: false,
    order: 10,
    brief: L('企业 IT 项目交付与资源统一管理平台', 'Enterprise IT Project Delivery & Resource Management Platform'),
    description: L(
      '一个把项目基础信息、前后端资源、成员、外部依赖（OSS/数据库/Redis/中间件）和账号权限收口到一个控制台的企业内部管理工具——方便日常维护、交接与审计。包含项目总览仪表盘、项目管理、成员管理、外部资源管理、账号管理与登录注册等模块，支持角色权限、公开注册开关与 Bearer JWT 认证。',
      'An internal enterprise management tool that consolidates project basics, frontend/backend resources, members, external dependencies (OSS/DB/Redis/middleware), and account permissions into one console, for daily maintenance, handover, and auditing. Includes a project overview dashboard, project management, member management, external resource management, account management, and login/registration, with role-based permissions, a public-registration switch, and Bearer JWT auth.'
    ),
    repoUrl: 'https://github.com/gouxinjie/it-project-console',
    deployPath: '',
    startMode: L(
      '本地启动：运行 setup_and_start.bat（一键初始化依赖、同步管理员配置并拉起前后端），或手动 `python -m uvicorn app.main:app` 启动后端（8000）+ `pnpm run dev` 启动前端（Vite 3000，代理 /api 到 8000）',
      'Local: run setup_and_start.bat (one-click dependency init, sync admin config, and start frontend/backend), or manually `python -m uvicorn app.main:app` for backend (8000) + `pnpm run dev` for frontend (Vite 3000, proxy /api to 8000).'
    ),
    status: '未发布',
    remark: L('', ''),
    port: '',
    url: null,
    covers: ['/images/project-cover/it-project-console.png', '/images/project-cover/it-project-console-1.png', '/images/project-cover/it-project-console-2.png', '/images/project-cover/it-project-console-3.png', '/images/project-cover/it-project-console-4.png'],
    techStackBrief: L(
      'React 18 + Vite + TypeScript 前端、Ant Design 5、Tailwind CSS、React Router 6、Axios、ECharts；FastAPI + SQLAlchemy 2.0 + MySQL 后端、Pydantic v2、JWT（python-jose）认证、passlib[bcrypt] 密码哈希',
      'React 18 + Vite + TypeScript frontend, Ant Design 5, Tailwind CSS, React Router 6, Axios, ECharts; FastAPI + SQLAlchemy 2.0 + MySQL backend, Pydantic v2, JWT (python-jose) auth, passlib[bcrypt] password hashing'
    ),
    techStackDetail: [
      { category: L('前端框架', 'Frontend'), tech: L('React 18 + Vite + TypeScript', 'React 18 + Vite + TypeScript') },
      { category: L('UI 组件库', 'UI Library'), tech: L('Ant Design 5（+ @ant-design/icons）', 'Ant Design 5 (+ @ant-design/icons)') },
      { category: L('样式', 'Styling'), tech: L('Tailwind CSS 3 + SCSS（sass）', 'Tailwind CSS 3 + SCSS (sass)') },
      { category: L('路由', 'Routing'), tech: L('React Router 6', 'React Router 6') },
      { category: L('HTTP 客户端', 'HTTP Client'), tech: L('Axios', 'Axios') },
      { category: L('图表', 'Charts'), tech: L('ECharts 5（echarts-for-react）', 'ECharts 5 (echarts-for-react)') },
      { category: L('日期处理', 'Date Handling'), tech: L('dayjs', 'dayjs') },
      { category: L('后端框架', 'Backend'), tech: L('FastAPI + Uvicorn', 'FastAPI + Uvicorn') },
      { category: L('ORM', 'ORM'), tech: L('SQLAlchemy 2.0', 'SQLAlchemy 2.0') },
      { category: L('数据库', 'Database'), tech: L('MySQL 5.7 / 8.0（PyMySQL 驱动）', 'MySQL 5.7 / 8.0 (PyMySQL driver)') },
      { category: L('数据校验', 'Validation'), tech: L('Pydantic v2 + pydantic-settings', 'Pydantic v2 + pydantic-settings') },
      { category: L('认证', 'Auth'), tech: L('JWT（python-jose）+ passlib[bcrypt] 密码哈希', 'JWT (python-jose) + passlib[bcrypt] password hashing') },
      { category: L('数据库迁移', 'DB Migration'), tech: L('Alembic', 'Alembic') },
      { category: L('配置', 'Config'), tech: L('python-dotenv（.env）', 'python-dotenv (.env)') },
      { category: L('包管理', 'Package Manager'), tech: L('前端 pnpm / npm；后端 pip', 'Frontend pnpm / npm; Backend pip') },
      { category: L('代码质量', 'Code Quality'), tech: L('ESLint（前端）', 'ESLint (frontend)') }
    ]
  },
  {
    id: 'animated-login-react',
    title: 'Animated Login React',
    category: L('应用', 'Application'),
    tags: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'CSS Animation'],
    featured: false,
    order: 9.5,
    brief: L('交互式动画登录页示例', 'Interactive Animated Login Page Demo'),
    description: L(
      '一个基于 React + Vite 的交互式登录页示例。页面左侧是会响应用户操作的抽象角色动画（眼球跟随鼠标、随机眨眼、回避/偷看密码、提交结果反馈），右侧是带邮箱与密码校验、显示/隐藏密码、提交状态反馈的演示登录表单。重点在状态联动、角色反馈和按钮动效，而非真实后端认证——登录流程为前端模拟（正确密码固定为 123456，成功触发庆祝动效，失败触发回弹反馈）。',
      'A React + Vite interactive login page demo. The left side shows an abstract character animation that responds to the user (eyes follow the cursor, random blinks, avoids/peeks at the password, reacts to submit results); the right side is a demo login form with email/password validation, show/hide password, and submit-state feedback. The focus is on state linkage, character feedback, and button motion, not real backend auth. The login flow is front-end simulated (correct password fixed as 123456; success triggers a celebration animation, failure a bounce-back).'
    ),
    repoUrl: 'https://github.com/gouxinjie/animatedLogin-react',
    deployPath: '',
    startMode: L(
      '本地启动：`npm install` 安装依赖，然后 `npm run dev` 启动 Vite 开发服务器（默认 http://localhost:5173）；`npm run build` 构建产物并部署上线。线上访问 https://login.gouxinjie.com',
      'Local: `npm install` to install deps, then `npm run dev` to start the Vite dev server (default http://localhost:5173); `npm run build` to build and deploy. Live at https://login.gouxinjie.com'
    ),
    status: '正常运行',
    remark: L('已上线', 'Live'),
    port: '',
    url: 'https://login.gouxinjie.com',
    covers: [
      '/images/project-cover/animated-login-react.png',
      '/images/project-cover/animated-login-react-1.png',
      '/images/project-cover/animated-login-react-2.png',
    ],
    techStackBrief: L(
      'React 18 + Vite 5 前端、Tailwind CSS 4、Framer Motion 12 动画、原生 CSS 关键帧动画、JavaScript (JSX)',
      'React 18 + Vite 5 frontend, Tailwind CSS 4, Framer Motion 12 animation, native CSS keyframe animation, JavaScript (JSX)'
    ),
    techStackDetail: [
      { category: L('前端框架', 'Frontend'), tech: L('React 18 + Vite 5', 'React 18 + Vite 5') },
      { category: L('样式', 'Styling'), tech: L('Tailwind CSS 4 + 原生 CSS 关键帧动画', 'Tailwind CSS 4 + native CSS keyframe animation') },
      { category: L('动画', 'Animation'), tech: L('Framer Motion 12', 'Framer Motion 12') },
      { category: L('语言', 'Language'), tech: L('JavaScript（JSX）', 'JavaScript (JSX)') },
      { category: L('构建', 'Build'), tech: L('Vite 5', 'Vite 5') },
      { category: L('包管理', 'Package Manager'), tech: L('npm', 'npm') }
    ]
  },
  {
    id: "my-dify-chat",
    title: "My Dify Chat",
    category: L("应用", "Application"),
    tags: ["React", "Next.js", "Monorepo", "Tailwind CSS", "Prisma", "Ant Design", "TypeScript"],
    featured: false,
    order: 12,
    brief: L("基于 Dify 的企业级 AI 聊天与管理平台", "Enterprise-grade AI Chat & Management Platform based on Dify"),
    description: L(
      "My Dify Chat 是基于开源 Dify Chat 二次开发的企业级聊天应用解决方案，采用现代化的 pnpm Monorepo 架构。项目集成了 Dify AI 能力，提供可扩展、易维护的聊天机器人前端及可视化管理平台。包含独立的 Next.js 管理后台（负责用户认证、应用配置、数据库管理、API 代理）与 React + RSBuild 沉浸式聊天前端，并深度集成钉钉免登及工作台访问，支持 SQLite / MySQL / PostgreSQL 多数据库与多环境（本地 / UAT / 生产）部署。",
      "My Dify Chat is an enterprise-grade chat application solution built on the open-source Dify Chat, using a modern pnpm Monorepo architecture. It integrates Dify AI capabilities and provides an extensible, maintainable chatbot frontend and a visual management platform. It includes a standalone Next.js admin backend (user auth, app config, DB management, API proxy) and a React + RSBuild immersive chat frontend, with deep DingTalk password-free login and workspace access, supporting SQLite / MySQL / PostgreSQL and multi-environment (local / UAT / production) deployment."
    ),
    repoUrl: "https://gitee.com/gou-xinjie/my-dify-chat",
    deployPath: "",
    startMode: L(
      "本地启动：根目录执行 `pnpm install` 安装依赖；初始化数据库（默认 MySQL）`pnpm --filter dify-chat-platform db:push`，创建管理员 `pnpm --filter dify-chat-platform create-admin`；启动管理后台 `pnpm dev:platform`（http://localhost:5300），启动聊天应用 `pnpm dev:react`（http://localhost:5200）。生产构建：`pnpm build`；支持 Docker Compose 部署。",
      "Local: run `pnpm install` at root; init DB (default MySQL) `pnpm --filter dify-chat-platform db:push`; create admin `pnpm --filter dify-chat-platform create-admin`; start admin `pnpm dev:platform` (http://localhost:5300), start chat `pnpm dev:react` (http://localhost:5200). Production: `pnpm build`; Docker Compose supported."
    ),
    status: "未发布",
    remark: L('', ''),
    port: "5300",
    url: null,
    covers: [
      '/images/project-cover/my-dify-chat.png',
      '/images/project-cover/my-dify-chat-1.png',
    ],
    techStackBrief: L(
      "React 19 + Next.js 15 管理后台、React 19 + RSBuild 聊天前端、TypeScript、Ant Design 6、Tailwind CSS（v3/v4）、Prisma ORM、NextAuth.js 认证、Zustand 状态管理、pnpm Monorepo",
      "React 19 + Next.js 15 admin, React 19 + RSBuild chat frontend, TypeScript, Ant Design 6, Tailwind CSS (v3/v4), Prisma ORM, NextAuth.js auth, Zustand, pnpm Monorepo"
    ),
    techStackDetail: [
      { category: L("前端框架", "Frontend"), tech: L("React 19 + Next.js 15（platform）、React 19 + RSBuild（react-app）", "React 19 + Next.js 15 (platform), React 19 + RSBuild (react-app)") },
      { category: L("构建工具", "Build Tool"), tech: L("RSBuild、RSLib、pnpm workspace", "RSBuild, RSLib, pnpm workspace") },
      { category: L("UI 系统", "UI System"), tech: L("Ant Design 6、Tailwind CSS（react-app v3 / platform v4）、Lucide Icons", "Ant Design 6, Tailwind CSS (react-app v3 / platform v4), Lucide Icons") },
      { category: L("状态管理", "State Management"), tech: L("React Hooks、Zustand", "React Hooks, Zustand") },
      { category: L("数据持久化", "Persistence"), tech: L("Prisma ORM（SQLite / MySQL / PostgreSQL）", "Prisma ORM (SQLite / MySQL / PostgreSQL)") },
      { category: L("认证方案", "Auth"), tech: L("NextAuth.js", "NextAuth.js") },
      { category: L("语言", "Language"), tech: L("TypeScript", "TypeScript") },
      { category: L("质量保证", "Quality"), tech: L("ESLint、Prettier、Biome、Vitest", "ESLint, Prettier, Biome, Vitest") },
      { category: L("包管理", "Package Manager"), tech: L("pnpm", "pnpm") }
    ]
  },
  {
    "id": "life-record-hub",
    "title": "life-record-hub",
    "category": L("应用", "Application"),
    "tags": ["React", "FastAPI", "MySQL", "TypeScript", "Python"],
    "featured": false,
    "order": 13,
    "brief": L("个人生活记录效率助手", "Personal Life-logging Productivity Assistant"),
    "description": L(
      "一个基于 FastAPI + React + MySQL 驱动的现代化个人事务管理效率助手。支持富文本/Markdown 双格式笔记、待办事项管理（优先级/星标/截止日期）、每日打卡习惯追踪（可视化进度）、体重趋势记录与目标管理、食谱收藏与管理，以及响应式多主题切换",
      "A modern personal task-management productivity assistant powered by FastAPI + React + MySQL. Supports rich-text / Markdown dual-format notes, todo management (priority / star / due date), daily habit tracking with visual progress, weight-trend logging and goal management, recipe collection and management, plus responsive multi-theme switching."
    ),
    "repoUrl": "https://github.com/gouxinjie/life-record-hub",
    "deployPath": "",
    "startMode": L('', ''),
    "status": "未发布",
    "remark": L('', ''),
    "port": "",
    "url": null,
    "covers": ['/images/project-cover/life-record-hub.png', '/images/project-cover/life-record-hub-1.png', '/images/project-cover/life-record-hub-2.png', '/images/project-cover/life-record-hub-3.png',],
    "techStackBrief": L(
      "React 18、Vite 5、TypeScript 5 前端、React Router 6、Ant Design 5 + Tailwind CSS + SCSS 样式、Axios 请求、React Context 状态管理、FastAPI + Uvicorn 后端、MySQL 8 数据库、SQLAlchemy 2.0 ORM、OAuth2 + JWT + bcrypt 鉴权",
      "React 18, Vite 5, TypeScript 5 frontend, React Router 6, Ant Design 5 + Tailwind CSS + SCSS, Axios, React Context state, FastAPI + Uvicorn backend, MySQL 8, SQLAlchemy 2.0 ORM, OAuth2 + JWT + bcrypt auth"
    ),
    "techStackDetail": [
      { "category": L("前端框架", "Frontend"), "tech": L("React 18.2 + Vite 5.0 + TypeScript 5.2", "React 18.2 + Vite 5.0 + TypeScript 5.2") },
      { "category": L("路由", "Routing"), "tech": L("React Router DOM v6", "React Router DOM v6") },
      { "category": L("状态管理", "State Management"), "tech": L("React Context（ThemeContext 主题切换）", "React Context (ThemeContext theme switching)") },
      { "category": L("UI 组件库", "UI Library"), "tech": L("Ant Design 5.11 + @ant-design/icons 5.2", "Ant Design 5.11 + @ant-design/icons 5.2") },
      { "category": L("样式方案", "Styling"), "tech": L("Tailwind CSS 3.4 + SCSS/SCSS Modules + CSS 变量主题", "Tailwind CSS 3.4 + SCSS/SCSS Modules + CSS variable theming") },
      { "category": L("请求", "HTTP Client"), "tech": L("Axios（拦截器自动注入 Bearer Token，统一错误处理）", "Axios (interceptor auto-injects Bearer Token, unified error handling)") },
      { "category": L("富文本编辑器", "Rich Text Editor"), "tech": L("react-quill-new 3.7（Quill）", "react-quill-new 3.7 (Quill)") },
      { "category": L("Markdown 渲染", "Markdown"), "tech": L("react-markdown 10.1 + remark-gfm 4.0", "react-markdown 10.1 + remark-gfm 4.0") },
      { "category": L("图表", "Charts"), "tech": L("Recharts 2.9（体重趋势可视化）", "Recharts 2.9 (weight-trend visualization)") },
      { "category": L("日期处理", "Date Handling"), "tech": L("dayjs 1.11", "dayjs 1.11") },
      { "category": L("后端", "Backend"), "tech": L("FastAPI 0.104 + Uvicorn 0.24（ASGI）", "FastAPI 0.104 + Uvicorn 0.24 (ASGI)") },
      { "category": L("数据库", "Database"), "tech": L("MySQL 8.0 + PyMySQL 1.1 + SQLAlchemy 2.0 ORM", "MySQL 8.0 + PyMySQL 1.1 + SQLAlchemy 2.0 ORM") },
      { "category": L("鉴权", "Auth"), "tech": L("OAuth2 Password Flow + python-jose JWT + passlib[bcrypt]", "OAuth2 Password Flow + python-jose JWT + passlib[bcrypt]") },
      { "category": L("数据校验", "Validation"), "tech": L("Pydantic 2.5 + pydantic-settings 2.1", "Pydantic 2.5 + pydantic-settings 2.1") },
      { "category": L("文件上传", "File Upload"), "tech": L("python-multipart", "python-multipart") },
      { "category": L("配置", "Config"), "tech": L("python-dotenv", "python-dotenv") },
      { "category": L("运行环境", "Runtime"), "tech": L("Node.js 18+ / Python 3.8+ / MySQL 8.0+", "Node.js 18+ / Python 3.8+ / MySQL 8.0+") },
      { "category": L("包管理", "Package Manager"), "tech": L("pnpm（前端）/ pip（后端）", "pnpm (frontend) / pip (backend)") },
      { "category": L("Monorepo 启动", "Monorepo"), "tech": L("concurrently（跨平台并行启动前后端）", "concurrently (cross-platform parallel start of frontend/backend)") }
    ]
  }
];

/**
 * 所有项目的数组（可直接用于展示或数据处理）
 * @description covers 中的本地路径在此统一转换为 OSS 访问地址，
 *              卡片封面、轮播图与灯箱等所有消费方均自动获得加速后的图片地址
 */
export const projects: Project[] = rawProjects.map((project) => ({
  ...project,
  covers: assetUrls(project.covers),
}));
