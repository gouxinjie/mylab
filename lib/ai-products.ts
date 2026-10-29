/**
 * @file ai-products.ts
 * @description 市面上主流 AI 产品展示数据（仅作展示，链接均为官方站点）
 * @author gouxinjie
 * @created 2026-07-16
 * @updated 2026-10-29 精简为主流高热度产品，新增 AI 办公 / AI 浏览器分类，修正 WorkBuddy 归属与已更名、已停运条目
 */

/** 双语文案 */
export interface I18nText {
  /** 简体中文 */
  zh: string;
  /** 英文 */
  en: string;
}

/** 产品所属区域 */
export type AiRegion = "domestic" | "overseas";

/** 区域双语标签（国内 / 国外） */
export const aiRegionLabels: Record<AiRegion, I18nText> = {
  domestic: { zh: "国内", en: "Domestic" },
  overseas: { zh: "国外", en: "Overseas" },
};

/** 产品分类（用于 Tab 切换栏） */
export type AiCategory =
  | "chat"
  | "search"
  | "dev"
  | "agent"
  | "office"
  | "image"
  | "video"
  | "audio"
  | "browser"
  | "platform";

/** 分类双语标签（含「全部」） */
export const aiCategoryLabels: Record<AiCategory | "all", I18nText> = {
  all: { zh: "全部", en: "All" },
  chat: { zh: "AI 对话", en: "AI Chat" },
  search: { zh: "AI 搜索", en: "AI Search" },
  dev: { zh: "AI 开发工具", en: "AI Dev Tools" },
  agent: { zh: "AI 智能体", en: "AI Agents" },
  office: { zh: "AI 办公", en: "AI Office" },
  image: { zh: "文生图", en: "Image" },
  video: { zh: "文生视频", en: "Video" },
  audio: { zh: "音乐 & 音频", en: "Music & Audio" },
  browser: { zh: "AI 浏览器", en: "AI Browser" },
  platform: { zh: "模型 & 平台", en: "Models & Platform" },
};

/** Tab 展示顺序（首项为「全部」，按赛道热度与使用频次排列） */
export const categoryOrder: (AiCategory | "all")[] = [
  "all",
  "chat",
  "search",
  "dev",
  "agent",
  "office",
  "image",
  "video",
  "audio",
  "browser",
  "platform",
];

/** 单个 AI 产品展示条目 */
export interface AiProduct {
  /** 产品名称（专有名词，语言无关） */
  name: string;
  /** 官方网站地址 */
  url: string;
  /** 分类（对应 Tab） */
  category: AiCategory;
  /** 一句话简介（双语） */
  desc: I18nText;
  /** 所属区域：国内 / 国外 */
  region: AiRegion;
  /** 品牌色（头像底色、标签边框、公司名色） */
  accent: string;
  /** 所属公司 / 团队名称（双语） */
  company: I18nText;
  /** 卡片右上角标记（双语，可选）：如「🔥 热门」「⭐ 推荐」；不填则使用 company 名 */
  badge?: I18nText;
  /** 产品功能标签（双语，最多 4 个）：在简介下方以彩色小标签展示 */
  tags?: I18nText[];
  /** 品牌图标地址（可选）：不填则自动使用本地 /logos/<域名>.png */
  logo?: string;
}

/**
 * 市面主流 AI 产品清单
 * @description 按「分类 + 国内/国外」组织，仅收录各赛道头部与高热度产品
 */
export const aiProducts: AiProduct[] = [
  // ──────────────── 国外（Overseas） ────────────────
  {
    name: "ChatGPT",
    url: "https://chatgpt.com",
    category: "chat",
    desc: {
      zh: "OpenAI 的旗舰 AI 助手，GPT-5 系列驱动，支持联网检索、文件解析、图像理解与生成、深度研究（Deep Research）与自主购物代理，覆盖写作、分析、编程等全场景任务。",
      en: "OpenAI's flagship assistant powered by the GPT-5 series, with web browsing, file analysis, vision, image generation, Deep Research and a shopping agent — covering writing, analysis and coding end to end.",
    },
    region: "overseas",
    accent: "#10A37F",
    company: { zh: "OpenAI", en: "OpenAI" },
    badge: { zh: "🔥 热门", en: "🔥 Hot" },
    tags: [
      { zh: "智能对话", en: "AI Chat" },
      { zh: "深度研究", en: "Deep Research" },
      { zh: "代码生成", en: "Code Gen" },
    ],
  },
  {
    name: "Claude",
    url: "https://claude.ai",
    category: "chat",
    desc: {
      zh: "Anthropic 打造的对话模型，以超长上下文窗口与严谨的逻辑推理见长，注重安全可控输出，适合复杂文档分析、深度研究与专业写作，并在代码任务上口碑领先。",
      en: "Anthropic's model with ultra-long context and precise reasoning, prioritizing safe, controllable output — ideal for complex documents, deep research and professional writing, with a strong reputation in coding.",
    },
    region: "overseas",
    accent: "#D97757",
    company: { zh: "Anthropic", en: "Anthropic" },
    badge: { zh: "⭐ 推荐", en: "⭐ Recommend" },
    tags: [
      { zh: "长文本理解", en: "Long Context" },
      { zh: "严谨推理", en: "Reasoning" },
      { zh: "安全可靠", en: "Safe & Reliable" },
    ],
  },
  {
    name: "Gemini",
    url: "https://gemini.google.com",
    category: "chat",
    desc: {
      zh: "Google 的多模态大模型，原生支持文本、图像、音频与视频输入，深度整合搜索、Gmail、YouTube、Google Workspace 等生态服务，编程与多模态能力位居第一梯队。",
      en: "Google's multimodal model natively handling text, images, audio and video, deeply integrated with Search, Gmail, YouTube and Workspace — a top-tier performer in coding and multimodal tasks.",
    },
    region: "overseas",
    accent: "#4285F4",
    company: { zh: "Google", en: "Google" },
    tags: [
      { zh: "多模态", en: "Multimodal" },
      { zh: "实时搜索", en: "Search" },
      { zh: "Google 生态", en: "Ecosystem" },
    ],
  },
  {
    name: "Grok",
    url: "https://grok.com",
    category: "chat",
    desc: {
      zh: "马斯克 xAI 推出的对话模型，默认接入 X 平台实时信息流，风格幽默直白、回答大胆，支持图像生成与语音交互，适合追踪热点话题与轻松随性的日常聊天。",
      en: "xAI's conversational model with native X (Twitter) real-time access, known for its witty, unfiltered style, plus image generation and voice — great for hot takes and casual chats.",
    },
    region: "overseas",
    accent: "#111111",
    company: { zh: "xAI", en: "xAI" },
    badge: { zh: "X 官方", en: "X Official" },
    tags: [
      { zh: "实时联网", en: "Real-time Web" },
      { zh: "幽默风格", en: "Witty" },
      { zh: "X 集成", en: "X Integration" },
    ],
  },
  {
    name: "Microsoft Copilot",
    url: "https://copilot.microsoft.com",
    category: "chat",
    desc: {
      zh: "微软的 AI 助手，打通 Windows、Edge 与 Microsoft 365 全家桶，可在 Word、Excel、PowerPoint、Teams 与 Outlook 中直接调用，擅长基于企业数据的办公协作与会议纪要。",
      en: "Microsoft's assistant woven into Windows, Edge and Microsoft 365 — callable inside Word, Excel, PowerPoint, Teams and Outlook, excelling at enterprise-grounded collaboration and meeting notes.",
    },
    region: "overseas",
    accent: "#0078D4",
    company: { zh: "Microsoft", en: "Microsoft" },
    tags: [
      { zh: "Office 集成", en: "Office Suite" },
      { zh: "企业场景", en: "Enterprise" },
      { zh: "多模态", en: "Multimodal" },
    ],
  },
  {
    name: "Meta AI",
    url: "https://www.meta.ai",
    category: "chat",
    desc: {
      zh: "Meta 的通用 AI 助手，深度集成 Facebook、Instagram、WhatsApp 等社交产品，并接入 Ray-Ban 智能眼镜，实现拍照问答、实时翻译与免手操交互。",
      en: "Meta's assistant woven into Facebook, Instagram and WhatsApp, plus Ray-Ban smart glasses for photo Q&A, real-time translation and hands-free interaction.",
    },
    region: "overseas",
    accent: "#0866FF",
    company: { zh: "Meta", en: "Meta" },
    tags: [
      { zh: "社交集成", en: "Social" },
      { zh: "智能眼镜", en: "Smart Glasses" },
      { zh: "多模态", en: "Multimodal" },
    ],
  },
  {
    name: "Qwen Chat",
    url: "https://qwen.ai",
    category: "chat",
    desc: {
      zh: "阿里巴巴千问系列的国际版入口，面向海外开发者和用户提供对话、图像编辑、深度研究、图像与视频生成及 Artifacts 代码预览，千问已开源 400 余款模型，衍生模型数量全球领先。",
      en: "The international gateway to Alibaba's Qwen series — chat, image editing, deep research, image and video generation and Artifacts previews for global users, backed by 400+ open-sourced Qwen models.",
    },
    region: "overseas",
    accent: "#615CED",
    company: { zh: "阿里云", en: "Alibaba Cloud" },
    tags: [
      { zh: "多模态", en: "Multimodal" },
      { zh: "深度研究", en: "Deep Research" },
      { zh: "开源模型", en: "Open Models" },
    ],
  },
  {
    name: "Perplexity",
    url: "https://www.perplexity.ai",
    category: "search",
    desc: {
      zh: "对话式 AI 搜索引擎，每次回答均附带真实来源引用链接，支持聚焦搜索特定网站或领域，并提供深度研究（Deep Research）模式，适合学术研究、事实核查与商业调研。",
      en: "A conversational AI search engine that answers with real cited sources, supports focused searches within specific sites and offers a Deep Research mode for academia, fact-checking and business research.",
    },
    region: "overseas",
    accent: "#20808D",
    company: { zh: "Perplexity", en: "Perplexity" },
    tags: [
      { zh: "对话搜索", en: "Conversational" },
      { zh: "来源引用", en: "Citations" },
      { zh: "深度研究", en: "Research" },
    ],
  },
  {
    name: "Comet",
    url: "https://www.perplexity.ai/comet",
    category: "browser",
    desc: {
      zh: "Perplexity 推出的 AI 原生浏览器，侧边栏常驻智能助手，可跨标签页理解上下文、总结网页、管理邮件日历并代为执行多步任务，把浏览器变成可委托的操作代理。",
      en: "Perplexity's AI-native browser with a persistent side assistant that understands cross-tab context, summarizes pages, handles email and calendar, and executes multi-step tasks as a delegable agent.",
    },
    region: "overseas",
    accent: "#20808D",
    company: { zh: "Perplexity", en: "Perplexity" },
    tags: [
      { zh: "AI 浏览器", en: "AI Browser" },
      { zh: "跨页理解", en: "Context" },
      { zh: "任务代理", en: "Agentic" },
    ],
  },
  {
    name: "Dia",
    url: "https://www.diabrowser.com",
    category: "browser",
    desc: {
      zh: "The Browser Company 打造的 AI 浏览器，界面接近 Chrome 但把对话能力放在核心位置，可读取已访问页面与登录状态下的上下文，支持晨间简报、跨应用信息整合与写作辅助。",
      en: "The Browser Company's AI browser — Chrome-like UI with chat at its core, reading visited and logged-in pages for morning briefs, cross-app synthesis and writing help.",
    },
    region: "overseas",
    accent: "#111827",
    company: { zh: "The Browser Company", en: "The Browser Company" },
    tags: [
      { zh: "AI 浏览器", en: "AI Browser" },
      { zh: "晨间简报", en: "Daily Brief" },
      { zh: "跨应用整合", en: "Synthesis" },
    ],
  },
  {
    name: "Cursor",
    url: "https://cursor.com",
    category: "dev",
    desc: {
      zh: "基于 VS Code 的 AI 代码编辑器，可深度理解整个代码库结构与上下文，支持多文件联编、内联对话、后台 Agent 与一键应用修改，是目前使用最广的 AI IDE。",
      en: "A VS Code-based AI editor that deeply understands your codebase, supporting multi-file edits, inline chat, background agents and one-click changes — the most widely used AI IDE.",
    },
    region: "overseas",
    accent: "#000000",
    company: { zh: "Cursor", en: "Cursor" },
    tags: [
      { zh: "AI 编辑器", en: "AI Editor" },
      { zh: "代码库理解", en: "Codebase" },
      { zh: "智能补全", en: "Completion" },
    ],
  },
  {
    name: "GitHub Copilot",
    url: "https://github.com/features/copilot",
    category: "dev",
    desc: {
      zh: "GitHub 与 OpenAI 联合打造的编程助手，深度集成 VS Code 与 JetBrains 等主流 IDE，提供行级/块级代码实时补全、聊天问答、PR 描述自动生成与编码智能体。",
      en: "GitHub and OpenAI's coding assistant deeply integrated into VS Code, JetBrains and more, with live completions, chat Q&A, automated PR descriptions and a coding agent.",
    },
    region: "overseas",
    accent: "#6E5494",
    company: { zh: "GitHub + OpenAI", en: "GitHub + OpenAI" },
    tags: [
      { zh: "IDE 集成", en: "IDE Plugin" },
      { zh: "代码补全", en: "Completion" },
      { zh: "代码生成", en: "Code Gen" },
    ],
  },
  {
    name: "Claude Code",
    url: "https://code.claude.com",
    logo: "/logos/claude.ai.png",
    category: "dev",
    desc: {
      zh: "Anthropic 推出的终端原生 AI 编程智能体，深度理解整个代码库，可直接编辑文件、执行命令、管理 Git，并自主完成功能开发、Bug 修复与开发流程自动化。",
      en: "Anthropic's terminal-native coding agent that understands your entire codebase, edits files, runs commands, manages Git and autonomously ships features, fixes bugs and automates dev workflows.",
    },
    region: "overseas",
    accent: "#D97757",
    company: { zh: "Anthropic", en: "Anthropic" },
    badge: { zh: "🔥 热门", en: "🔥 Hot" },
    tags: [
      { zh: "终端 Agent", en: "Terminal Agent" },
      { zh: "代码库理解", en: "Codebase" },
      { zh: "任务自动化", en: "Automation" },
    ],
  },
  {
    name: "Kiro",
    url: "https://kiro.dev",
    logo: "/logos/kiro.dev.png",
    category: "dev",
    desc: {
      zh: "AWS 推出的 Spec 驱动 AI IDE，将需求转化为可执行规格文档，自动校验代码正确性、补齐单测并支持并行智能体协作；2026 年起正式接替 Amazon Q Developer（2027-04-30 完成迁移）。",
      en: "AWS's spec-driven AI IDE that turns prompts into executable specs, validates correctness, fills test gaps and runs parallel agents — officially succeeding Amazon Q Developer from 2026 (migration completes 2027-04-30).",
    },
    region: "overseas",
    accent: "#14B8A6",
    company: { zh: "AWS", en: "AWS" },
    tags: [
      { zh: "Spec 驱动", en: "Spec-driven" },
      { zh: "代码校验", en: "Validation" },
      { zh: "并行智能体", en: "Parallel Agents" },
    ],
  },
  {
    name: "Google Antigravity",
    url: "https://antigravity.google",
    logo: "/logos/antigravity.google.png",
    category: "dev",
    desc: {
      zh: "Google 推出的 Agent-first 智能体开发平台与 AI IDE，基于 Gemini 提供补全、自然语言编码指令与上下文感知的多智能体协作，强调让智能体自主承接完整开发任务。",
      en: "Google's agent-first development platform and AI IDE powered by Gemini, offering completion, natural-language commands and context-aware multi-agent collaboration for the agent era.",
    },
    region: "overseas",
    accent: "#4285F4",
    company: { zh: "Google", en: "Google" },
    badge: { zh: "🔥 热门", en: "🔥 Hot" },
    tags: [
      { zh: "AI IDE", en: "AI IDE" },
      { zh: "多智能体", en: "Multi-Agent" },
      { zh: "Gemini", en: "Gemini" },
    ],
  },
  {
    name: "TRAE",
    url: "https://trae.ai",
    category: "dev",
    desc: {
      zh: "字节跳动的 AI 开发平台国际版，2026 年 10 月将 TraeWork 与 TraeCode 合并为统一入口，Agent 模式与 IDE 模式无缝切换，从一句想法直达可运行、可交付的产品。",
      en: "ByteDance's international AI development platform — TraeWork and TraeCode merged into one entry in Oct 2026, switching seamlessly between Agent and IDE modes from idea to shippable product.",
    },
    region: "overseas",
    accent: "#0EA5E9",
    company: { zh: "字节跳动", en: "ByteDance" },
    tags: [
      { zh: "AI IDE", en: "AI IDE" },
      { zh: "Agent 模式", en: "Agent Mode" },
      { zh: "全链路开发", en: "End-to-end" },
    ],
  },
  {
    name: "Lovable",
    url: "https://lovable.dev",
    category: "dev",
    desc: {
      zh: "Vibe Coding 平台，用自然语言或截图描述需求即可生成可上线的全栈 Web 应用，自动完成前后端、数据库与部署，也支持文档生成、数据分析与图像视频产出。",
      en: "A vibe-coding platform that turns natural language or screenshots into deployable full-stack web apps — auto-handling frontend, backend, database and deployment, plus docs, data analysis and media output.",
    },
    region: "overseas",
    accent: "#FF6B6B",
    company: { zh: "Lovable", en: "Lovable" },
    tags: [
      { zh: "应用生成", en: "App Builder" },
      { zh: "全栈开发", en: "Full-stack" },
      { zh: "一键部署", en: "Deploy" },
    ],
  },
  {
    name: "v0",
    url: "https://v0.app",
    category: "dev",
    desc: {
      zh: "Vercel 推出的 AI 全栈应用构建工具，面向产品经理、设计师与工程师，用自然语言描述即可生成、迭代并部署 Web 应用，与 Next.js 生态和 Vercel 部署链路深度打通。",
      en: "Vercel's AI full-stack app builder for PMs, designers and engineers — describe in natural language to generate, iterate and deploy web apps, deeply tied to the Next.js and Vercel ecosystem.",
    },
    region: "overseas",
    accent: "#0F172A",
    company: { zh: "Vercel", en: "Vercel" },
    tags: [
      { zh: "应用生成", en: "App Builder" },
      { zh: "界面生成", en: "UI Gen" },
      { zh: "Vercel 部署", en: "Deploy" },
    ],
  },
  {
    name: "Codex",
    url: "https://openai.com/codex",
    category: "agent",
    desc: {
      zh: "OpenAI 的自主编码 Agent，可在云端独立规划任务、编写完整代码、运行测试并直接提交 Pull Request，实现从需求到代码的端到端自动化开发。",
      en: "OpenAI's autonomous coding agent that independently plans tasks, writes code, runs tests and submits PRs in the cloud — end-to-end automated development from prompt to merge.",
    },
    region: "overseas",
    accent: "#10A37F",
    company: { zh: "OpenAI", en: "OpenAI" },
    tags: [
      { zh: "自主编码", en: "Autonomous" },
      { zh: "云端规划", en: "Cloud" },
      { zh: "PR 自动化", en: "PR Auto" },
    ],
  },
  {
    name: "Devin",
    url: "https://devin.ai",
    category: "agent",
    desc: {
      zh: "Cognition 推出的自主软件工程师，在云端或本地独立运行，自带浏览器做端到端测试，可持续迭代直到 Pull Request 可合并，适合承接大规模重构与重复性工程任务。",
      en: "Cognition's autonomous software engineer running in the cloud or locally, testing end-to-end in its own browser and iterating until the PR is mergeable — ideal for large refactors and repetitive engineering work.",
    },
    region: "overseas",
    accent: "#0F172A",
    company: { zh: "Cognition", en: "Cognition" },
    tags: [
      { zh: "自主工程师", en: "Autonomous" },
      { zh: "端到端测试", en: "E2E Testing" },
      { zh: "PR 交付", en: "PR Delivery" },
    ],
  },
  {
    name: "NotebookLM",
    url: "https://notebooklm.google",
    category: "office",
    desc: {
      zh: "Google 的 AI 研究笔记工具，上传文档、网页或视频后生成摘要、思维导图与带引用来源的问答，并能一键产出双人对谈式播客，是知识整理与学习场景的效率利器。",
      en: "Google's AI research notebook — upload docs, pages or videos to get summaries, mind maps and cited Q&A, and turn sources into a two-host podcast for knowledge work and learning.",
    },
    region: "overseas",
    accent: "#4285F4",
    company: { zh: "Google", en: "Google" },
    tags: [
      { zh: "知识库", en: "Knowledge Base" },
      { zh: "来源引用", en: "Citations" },
      { zh: "音频概览", en: "Audio Overview" },
    ],
  },
  {
    name: "Gamma",
    url: "https://gamma.app",
    category: "office",
    desc: {
      zh: "AI 演示与文档生成工具，输入主题或粘贴长文即可自动生成排版完整的 PPT、网页与文档，支持品牌模板、图表与多语言输出，适合快速产出汇报与提案材料。",
      en: "An AI presentation and document generator that turns a topic or pasted text into well-designed decks, webpages and docs, with brand templates, charts and multilingual output.",
    },
    region: "overseas",
    accent: "#7C3AED",
    company: { zh: "Gamma", en: "Gamma" },
    tags: [
      { zh: "AI PPT", en: "AI Slides" },
      { zh: "文档生成", en: "Docs" },
      { zh: "品牌模板", en: "Templates" },
    ],
  },
  {
    name: "Midjourney",
    url: "https://www.midjourney.com",
    category: "image",
    desc: {
      zh: "领先的 AI 图像生成工具，以艺术化的光影质感与独特视觉风格著称，支持风格参考、角色一致性与局部重绘，广泛用于概念设计、插画创作与品牌视觉探索。",
      en: "A leading AI image generator renowned for artistic lighting and distinctive aesthetics, with style references, character consistency and inpainting — widely used for concept art, illustration and branding.",
    },
    region: "overseas",
    accent: "#1F1F1F",
    company: { zh: "Midjourney", en: "Midjourney" },
    tags: [
      { zh: "文生图", en: "Text-to-Image" },
      { zh: "艺术画风", en: "Artistic" },
      { zh: "创意设计", en: "Creative" },
    ],
  },
  {
    name: "FLUX",
    url: "https://bfl.ai",
    category: "image",
    desc: {
      zh: "Black Forest Labs 推出的视觉生成模型系列，FLUX 3 已统一图像、视频与音频生成能力，开源版本可本地部署并支持社区微调，是可控性最强的图像生成方案之一。",
      en: "Black Forest Labs' visual generation family — FLUX 3 unifies image, video and audio generation, while open-weight versions support self-hosting and community fine-tuning for maximum control.",
    },
    region: "overseas",
    accent: "#8B5CF6",
    company: { zh: "Black Forest Labs", en: "Black Forest Labs" },
    tags: [
      { zh: "文生图", en: "Text-to-Image" },
      { zh: "开源权重", en: "Open Weights" },
      { zh: "本地部署", en: "Self-hosted" },
    ],
  },
  {
    name: "Stable Diffusion",
    url: "https://stability.ai",
    category: "image",
    desc: {
      zh: "开源扩散模型，用户可完全本地部署与运行，支持自定义训练 LoRA/Checkpoint，拥有庞大的社区模型库与插件生态，图像生成高度可控可定制。",
      en: "An open-source diffusion model you can fully self-host, fine-tune with LoRA/Checkpoints, and tap into a massive community model library — offering unmatched control and customization.",
    },
    region: "overseas",
    accent: "#FF4F00",
    company: { zh: "Stability AI", en: "Stability AI" },
    tags: [
      { zh: "开源", en: "Open Source" },
      { zh: "本地部署", en: "Self-hosted" },
      { zh: "自定义模型", en: "Fine-tune" },
    ],
  },
  {
    name: "Adobe Firefly",
    url: "https://www.adobe.com/products/firefly.html",
    category: "image",
    desc: {
      zh: "Adobe 推出的商用安全生成式 AI 工具，训练数据均获版权授权，原生集成 Photoshop、Illustrator 等创意工具链，设计师可放心用于商业项目。",
      en: "Adobe's commercially-safe generative AI toolkit, trained on licensed data and natively integrated into Photoshop, Illustrator and Creative Cloud — built for worry-free commercial use.",
    },
    region: "overseas",
    accent: "#FF2D00",
    company: { zh: "Adobe", en: "Adobe" },
    tags: [
      { zh: "商用安全", en: "Commercial Safe" },
      { zh: "文生图", en: "Text-to-Image" },
      { zh: "Adobe 生态", en: "Adobe Ecosystem" },
    ],
  },
  {
    name: "Runway",
    url: "https://runwayml.com",
    category: "video",
    desc: {
      zh: "面向创作者的全能 AI 视频平台，支持文生视频、图生视频、视频风格迁移与专业级编辑调色，广泛应用于广告、电影预演与短视频创作。",
      en: "An all-in-one AI video platform for creators, supporting text-to-video, image-to-video, style transfer and professional editing — used widely in ads, film pre-vis and short-form content.",
    },
    region: "overseas",
    accent: "#00D8C4",
    company: { zh: "Runway", en: "Runway" },
    tags: [
      { zh: "文生视频", en: "Text-to-Video" },
      { zh: "视频编辑", en: "Editing" },
      { zh: "创作者工具", en: "Creator" },
    ],
  },
  {
    name: "Google Veo",
    url: "https://deepmind.google/models/veo/",
    category: "video",
    desc: {
      zh: "Google DeepMind 的文生视频模型，Veo 3.1 将音效、环境声与对白纳入同一次生成，支持 1080p / 4K 输出、场景延展与运镜控制，可通过 Gemini、Flow 与 API 调用。",
      en: "Google DeepMind's video model — Veo 3.1 generates sound effects, ambience and dialogue in one pass, with 1080p/4K output, scene extension and camera control via Gemini, Flow or the API.",
    },
    region: "overseas",
    accent: "#4285F4",
    company: { zh: "Google DeepMind", en: "Google DeepMind" },
    tags: [
      { zh: "文生视频", en: "Text-to-Video" },
      { zh: "原生音频", en: "Native Audio" },
      { zh: "4K 输出", en: "4K" },
    ],
  },
  {
    name: "Sora",
    url: "https://sora.com",
    category: "video",
    desc: {
      zh: "OpenAI 的文生视频模型，Sora 2 在物理运动、光影关系与场景延续性上表现突出，支持音画同步生成与可控时长，画质与一致性业界领先。",
      en: "OpenAI's text-to-video model — Sora 2 excels at physical motion, lighting and scene continuity, with synchronized audio and controllable duration, setting a high bar for quality and coherence.",
    },
    region: "overseas",
    accent: "#10A37F",
    company: { zh: "OpenAI", en: "OpenAI" },
    tags: [
      { zh: "文生视频", en: "Text-to-Video" },
      { zh: "音画同步", en: "Synced Audio" },
      { zh: "高保真", en: "High Fidelity" },
    ],
  },
  {
    name: "HeyGen",
    url: "https://www.heygen.com",
    category: "video",
    desc: {
      zh: "AI 数字人视频平台，上传或选择虚拟形象，输入文案即可自动生成带嘴型同步的多语言口播视频，广泛用于营销推广、企业培训与社交媒体内容。",
      en: "An AI avatar video platform — choose or upload an avatar, type a script, and get a lip-synced spokesperson video in multiple languages, perfect for marketing, training and social content.",
    },
    region: "overseas",
    accent: "#7C3AED",
    company: { zh: "HeyGen", en: "HeyGen" },
    tags: [
      { zh: "数字人", en: "Avatar" },
      { zh: "口播视频", en: "Spokesperson" },
      { zh: "多语言", en: "Multilingual" },
    ],
  },
  {
    name: "Suno",
    url: "https://suno.com",
    category: "audio",
    desc: {
      zh: "AI 音乐生成平台，输入歌词或文字描述即可一键生成包含人声、伴奏的完整歌曲，支持多种音乐风格与情感表达，生成品质接近专业水准。",
      en: "An AI music platform that turns lyrics or text prompts into full songs with vocals and instrumentals in one click, supporting diverse genres and emotions — quality rivaling professional production.",
    },
    region: "overseas",
    accent: "#FF7A00",
    company: { zh: "Suno", en: "Suno" },
    tags: [
      { zh: "AI 音乐", en: "AI Music" },
      { zh: "歌词生成", en: "Lyrics" },
      { zh: "完整歌曲", en: "Full Song" },
    ],
  },
  {
    name: "ElevenLabs",
    url: "https://elevenlabs.io",
    category: "audio",
    desc: {
      zh: "高拟真 AI 语音合成与克隆平台，少量音频样本即可复刻音色，支持数十种语言的文本转语音与配音，效果自然逼真，广泛用于有声书、播客与视频配音。",
      en: "A lifelike AI voice synthesis and cloning platform — clone a voice from short samples, with TTS and dubbing in dozens of languages, widely used for audiobooks, podcasts and voiceovers.",
    },
    region: "overseas",
    accent: "#111827",
    company: { zh: "ElevenLabs", en: "ElevenLabs" },
    tags: [
      { zh: "语音合成", en: "TTS" },
      { zh: "语音克隆", en: "Cloning" },
      { zh: "多语言", en: "Multilingual" },
    ],
  },
  {
    name: "Hugging Face",
    url: "https://huggingface.co",
    category: "platform",
    desc: {
      zh: "全球最大的开源 AI 模型与数据集社区，托管数十万预训练模型与数据集，提供免费推理与训练环境，被业界誉为「AI 领域的 GitHub」。",
      en: "The world's largest open-source AI hub hosting hundreds of thousands of models and datasets, with free inference and training — widely known as the 'GitHub for AI'.",
    },
    region: "overseas",
    accent: "#FFB000",
    company: { zh: "Hugging Face", en: "Hugging Face" },
    tags: [
      { zh: "开源社区", en: "Open Source" },
      { zh: "模型库", en: "Models" },
      { zh: "数据集", en: "Datasets" },
    ],
  },
  {
    name: "Mistral",
    url: "https://mistral.ai",
    category: "platform",
    desc: {
      zh: "法国开源 AI 公司，以轻量高效的大模型著称，同参数规模下性能领先，支持本地部署与企业私有化，是欧洲 AI 的代表力量。",
      en: "A French open-source AI lab known for lightweight, efficient models that lead their weight class, supporting self-hosting and enterprise privacy as Europe's AI champion.",
    },
    region: "overseas",
    accent: "#FF7000",
    company: { zh: "Mistral AI", en: "Mistral AI" },
    tags: [
      { zh: "开源", en: "Open Source" },
      { zh: "高效模型", en: "Efficient" },
      { zh: "欧洲", en: "EU" },
    ],
  },
  {
    name: "Ollama",
    url: "https://ollama.com",
    category: "platform",
    desc: {
      zh: "本地大模型运行工具，一条命令即可在个人电脑上下载、运行与切换开源模型，提供统一 API 与桌面客户端，是本地私有化部署 AI 的最低门槛方案。",
      en: "A local LLM runtime — one command to download, run and switch open models on your own machine, with a unified API and desktop app, the lowest-barrier path to private local AI.",
    },
    region: "overseas",
    accent: "#1F2937",
    company: { zh: "Ollama", en: "Ollama" },
    tags: [
      { zh: "本地运行", en: "Local" },
      { zh: "开源模型", en: "Open Models" },
      { zh: "隐私安全", en: "Privacy" },
    ],
  },
  {
    name: "OpenRouter",
    url: "https://openrouter.ai",
    category: "platform",
    desc: {
      zh: "统一的大模型 API 聚合网关，一个密钥即可调用 OpenAI、Anthropic、Google、开源社区等数百个模型，支持按量计费、模型对比与自动降级路由。",
      en: "A unified LLM API gateway — one key to call hundreds of models from OpenAI, Anthropic, Google and the open-source community, with pay-per-use billing, comparisons and fallback routing.",
    },
    region: "overseas",
    accent: "#6366F1",
    company: { zh: "OpenRouter", en: "OpenRouter" },
    tags: [
      { zh: "多模型", en: "Multi-Model" },
      { zh: "统一 API", en: "Unified API" },
      { zh: "按量计费", en: "Pay-as-you-go" },
    ],
  },

  // ──────────────── 国内（Domestic） ────────────────
  {
    name: "豆包",
    url: "https://www.doubao.com",
    category: "chat",
    desc: {
      zh: "字节跳动旗下的综合 AI 助手，覆盖智能对话、内容创作、图像与视频生成、学习辅导与语音通话，深度接入抖音、飞书等字节生态产品，是国内月活规模最大的 AI 应用。",
      en: "ByteDance's all-in-one assistant covering chat, content creation, image and video generation, tutoring and voice calls — deeply tied to Douyin and Feishu, and China's largest AI app by MAU.",
    },
    region: "domestic",
    accent: "#FD4B55",
    company: { zh: "字节跳动", en: "ByteDance" },
    badge: { zh: "🔥 热门", en: "🔥 Hot" },
    tags: [
      { zh: "智能对话", en: "AI Chat" },
      { zh: "内容创作", en: "Creation" },
      { zh: "多模态", en: "Multimodal" },
    ],
  },
  {
    name: "千问",
    url: "https://www.qianwen.com",
    category: "chat",
    desc: {
      zh: "阿里巴巴的旗舰 AI 助手（原通义，2025 年 11 月更名），基于 Qwen 系列模型，提供深度推理、联网搜索、生图生视频、PPT 创作与工作助理能力，并已接入淘宝、高德、飞猪等生态实现「一句话办事」。",
      en: "Alibaba's flagship assistant (formerly Tongyi, renamed Nov 2025) powered by the Qwen series — deep reasoning, web search, image and video generation, slide creation and work assistance, connected to Taobao, Amap and Fliggy for one-sentence task execution.",
    },
    region: "domestic",
    accent: "#615CED",
    company: { zh: "阿里云", en: "Alibaba Cloud" },
    badge: { zh: "⭐ 推荐", en: "⭐ Recommend" },
    tags: [
      { zh: "深度推理", en: "Reasoning" },
      { zh: "生态办事", en: "Ecosystem" },
      { zh: "多模态", en: "Multimodal" },
    ],
  },
  {
    name: "DeepSeek",
    url: "https://www.deepseek.com",
    category: "chat",
    desc: {
      zh: "深度求索推出的开源大模型，以极低的训练与推理成本实现接近顶尖闭源模型的性能，数学推理与编程能力突出，API 定价大幅低于同级别竞品，性价比极高。",
      en: "DeepSeek's open-source model achieving near-top-tier performance at a fraction of the cost — excelling in math, reasoning and coding with API pricing far below competitors.",
    },
    region: "domestic",
    accent: "#4D6BFE",
    company: { zh: "深度求索", en: "DeepSeek" },
    badge: { zh: "⭐ 推荐", en: "⭐ Recommend" },
    tags: [
      { zh: "开源", en: "Open Source" },
      { zh: "高性价比", en: "Cost-Effective" },
      { zh: "推理能力强", en: "Reasoning" },
    ],
  },
  {
    name: "Kimi",
    url: "https://kimi.moonshot.cn",
    category: "chat",
    desc: {
      zh: "月之暗面推出的长上下文助手，支持单次处理超长文档，擅长论文精读、合同分析、长篇内容总结与多轮深度对话，K 系列模型发布后关注度持续走高。",
      en: "Moonshot's long-context assistant handling very long documents in a single session — strong at paper analysis, contract review, long-form summarization and deep multi-turn conversations.",
    },
    region: "domestic",
    accent: "#0B0B0B",
    company: { zh: "月之暗面", en: "Moonshot" },
    tags: [
      { zh: "长上下文", en: "Long Context" },
      { zh: "文档处理", en: "Documents" },
      { zh: "中文优化", en: "Chinese" },
    ],
  },
  {
    name: "腾讯元宝",
    url: "https://yuanbao.tencent.com",
    category: "chat",
    desc: {
      zh: "腾讯基于自研混元大模型打造的 C 端 AI 助手，深度融合微信公众号、视频号等生态信源，支持混元与 DeepSeek 双模型切换、联网搜索、智能识图与拍题答疑。",
      en: "Tencent's consumer assistant built on the Hunyuan model, deeply integrating WeChat official accounts and Channels — with Hunyuan/DeepSeek switching, web search, vision and photo Q&A.",
    },
    region: "domestic",
    accent: "#1677FF",
    company: { zh: "腾讯", en: "Tencent" },
    badge: { zh: "🔥 热门", en: "🔥 Hot" },
    tags: [
      { zh: "智能对话", en: "AI Chat" },
      { zh: "生态搜索", en: "Search" },
      { zh: "双模型", en: "Dual Model" },
    ],
  },
  {
    name: "文心",
    url: "https://chat.baidu.com",
    category: "chat",
    desc: {
      zh: "百度的 AI 助手（文心一言 → 文小言 → 文心），2026 年 6 月将网页版入口统一为「文心助手」，融合搜索、创作、办公文档编辑、定时任务与深度研究能力。",
      en: "Baidu's AI assistant (ERNIE Bot → Wenxiaoyan → Wenxin), whose web entry was unified as Wenxin Assistant in June 2026 — blending search, creation, office document editing, scheduled tasks and deep research.",
    },
    region: "domestic",
    accent: "#2932E1",
    company: { zh: "百度", en: "Baidu" },
    tags: [
      { zh: "中文优化", en: "Chinese" },
      { zh: "搜索融合", en: "Search" },
      { zh: "办公编辑", en: "Office" },
    ],
  },
  {
    name: "智谱清言",
    url: "https://chatglm.cn",
    category: "chat",
    desc: {
      zh: "清华系智谱 AI 基于 GLM 架构打造的对话助手，在中文逻辑推理、长篇写作与知识问答方面表现均衡，已整合文生视频「清影」等能力，并支撑 AutoGLM 等智能体产品。",
      en: "Tsinghua-backed Zhipu AI's GLM assistant — balanced Chinese reasoning, long-form writing and knowledge Q&A, now integrating the Qingying video model and powering AutoGLM agents.",
    },
    region: "domestic",
    accent: "#4F46E5",
    company: { zh: "智谱 AI", en: "Zhipu AI" },
    tags: [
      { zh: "中文推理", en: "Chinese Reasoning" },
      { zh: "清华系", en: "Tsinghua" },
      { zh: "GLM 模型", en: "GLM" },
    ],
  },
  {
    name: "讯飞星火",
    url: "https://xinghuo.xfyun.cn",
    category: "chat",
    desc: {
      zh: "科大讯飞推出的认知大模型，继承讯飞二十余年语音技术积累，在语音识别、合成与多方言支持方面具有显著优势，并推出面向教育、医疗、政务的垂直智能体。",
      en: "iFlytek's cognitive model leveraging 20+ years of speech tech — standout in recognition, synthesis and multi-dialect support, with vertical agents for education, healthcare and government.",
    },
    region: "domestic",
    accent: "#1F5EFF",
    company: { zh: "科大讯飞", en: "iFlytek" },
    tags: [
      { zh: "语音能力", en: "Speech" },
      { zh: "认知模型", en: "Cognitive" },
      { zh: "中文场景", en: "Chinese" },
    ],
  },
  {
    name: "MiniMax",
    url: "https://www.minimax.cn",
    category: "chat",
    desc: {
      zh: "MiniMax 的通用 AI 助手（原「海螺 AI」，后更名 MiniMax，海螺品牌转向视频业务），支持长文本理解、三维画面生成、语音实时交互与逻辑推理，并提供全栈开源生态。",
      en: "MiniMax's general assistant (formerly Hailuo AI; the Hailuo brand moved to video) — long-text understanding, 3D scene generation, real-time voice interaction and reasoning, with an open full-stack ecosystem.",
    },
    region: "domestic",
    accent: "#6D28D9",
    company: { zh: "MiniMax", en: "MiniMax" },
    tags: [
      { zh: "通用对话", en: "General Chat" },
      { zh: "语音交互", en: "Voice" },
      { zh: "开源生态", en: "Open Source" },
    ],
  },
  {
    name: "夸克",
    url: "https://quark.cn",
    category: "search",
    desc: {
      zh: "阿里巴巴旗下 AI 旗舰应用，把 AI 搜索、深度研究、网盘、扫描与学习工具整合为统一入口，支持拍照搜题、文档解析与多轮追问，是国内用户规模领先的 AI 搜索产品。",
      en: "Alibaba's flagship AI app unifying AI search, deep research, cloud drive, scanning and study tools — with photo-based Q&A, document parsing and multi-turn follow-ups, a leading Chinese AI search product.",
    },
    region: "domestic",
    accent: "#4B6EF5",
    company: { zh: "阿里巴巴", en: "Alibaba" },
    badge: { zh: "🔥 热门", en: "🔥 Hot" },
    tags: [
      { zh: "AI 搜索", en: "AI Search" },
      { zh: "深度研究", en: "Research" },
      { zh: "工具集合", en: "Toolkit" },
    ],
  },
  {
    name: "秘塔AI搜索",
    url: "https://metaso.cn",
    category: "search",
    desc: {
      zh: "无广告的 AI 搜索引擎，输入问题后直接返回结构化分析报告与引用来源，支持学术检索与深度研究模式，界面极简无干扰，被誉为中文 AI 搜索的标杆产品。",
      en: "An ad-free AI search engine that returns structured reports with cited sources, supporting academic retrieval and deep research mode — a benchmark for Chinese AI search with a clean UI.",
    },
    region: "domestic",
    accent: "#2F54EB",
    company: { zh: "秘塔科技", en: "Metaso" },
    badge: { zh: "🔥 热门", en: "🔥 Hot" },
    tags: [
      { zh: "无广告", en: "Ad-Free" },
      { zh: "结构化", en: "Structured" },
      { zh: "来源引用", en: "Citations" },
    ],
  },
  {
    name: "纳米AI",
    url: "https://www.n.cn",
    category: "search",
    desc: {
      zh: "360 推出的多智能体 AI 搜索与创作平台，首创「智能体蜂群」协作模式，可并行调度多个专家智能体完成深度搜索、研究报告、PPT 与视频生成等复合任务。",
      en: "360's multi-agent AI search and creation platform with a pioneering 'agent swarm' model, orchestrating parallel expert agents for deep search, research reports, slides and video generation.",
    },
    region: "domestic",
    accent: "#00A650",
    company: { zh: "360", en: "360" },
    tags: [
      { zh: "多智能体", en: "Multi-Agent" },
      { zh: "深度搜索", en: "Deep Search" },
      { zh: "报告生成", en: "Reports" },
    ],
  },
  {
    name: "Qoder CN",
    url: "https://www.aliyun.com/product/qodercn",
    logo: "/logos/qoder.com.svg",
    category: "dev",
    desc: {
      zh: "阿里云的 Agentic 编码平台（原「通义灵码」，2026 年 5 月 20 日正式更名），基于增强上下文工程与 Spec 驱动开发，提供 IDE、JetBrains 插件、CLI 与数字员工等形态，深度理解整个代码库并记忆开发习惯。",
      en: "Alibaba Cloud's agentic coding platform (formerly Tongyi Lingma, renamed May 20 2026) built on augmented context engineering and spec-driven development, offering IDE, JetBrains plugin, CLI and digital-employee forms with deep codebase understanding.",
    },
    region: "domestic",
    accent: "#FF7A45",
    company: { zh: "阿里云", en: "Alibaba Cloud" },
    badge: { zh: "🔥 热门", en: "🔥 Hot" },
    tags: [
      { zh: "Agentic IDE", en: "Agentic IDE" },
      { zh: "代码库理解", en: "Codebase" },
      { zh: "Spec 驱动", en: "Spec-driven" },
    ],
  },
  {
    name: "TRAE CN",
    url: "https://www.trae.cn",
    category: "dev",
    desc: {
      zh: "字节跳动的 AI 开发平台国内版，2026 年 10 月由 TraeWork 与 TraeCode 合并升级为全链路开发平台，Agent 模式与 IDE 模式无缝切换，支持自定义智能体与 MCP 工具装配。",
      en: "ByteDance's domestic AI development platform — TraeWork and TraeCode merged into an end-to-end platform in Oct 2026, switching between Agent and IDE modes with customizable agents and MCP tools.",
    },
    region: "domestic",
    accent: "#0EA5E9",
    company: { zh: "字节跳动", en: "ByteDance" },
    tags: [
      { zh: "AI IDE", en: "AI IDE" },
      { zh: "Agent 模式", en: "Agent Mode" },
      { zh: "MCP 工具", en: "MCP" },
    ],
  },
  {
    name: "CodeBuddy",
    url: "https://www.codebuddy.cn",
    logo: "/logos/www.codebuddy.cn.svg",
    category: "dev",
    desc: {
      zh: "腾讯云推出的 AI 代码助手，深度理解项目上下文与工程结构，提供实时补全、智能答疑、代码重构与多文件修改建议，支持多种主流开发语言与框架。",
      en: "Tencent Cloud's AI coding assistant that deeply understands project context and structure, offering live completions, smart Q&A, refactoring and multi-file edits across popular languages and frameworks.",
    },
    region: "domestic",
    accent: "#2F80ED",
    company: { zh: "腾讯云", en: "Tencent Cloud" },
    tags: [
      { zh: "代码助手", en: "Coding" },
      { zh: "项目理解", en: "Project" },
      { zh: "智能答疑", en: "Q&A" },
    ],
  },
  {
    name: "Manus",
    url: "https://manus.im",
    category: "agent",
    desc: {
      zh: "通用自主 Agent，能将复杂任务自动拆解为多步骤并逐一执行，覆盖深度研究、数据分析、文档撰写与流程自动化等专业场景，并推出 Wide Research 支持多智能体并发处理大规模任务。",
      en: "A general autonomous agent that decomposes complex tasks and executes them step by step — deep research, data analysis, document writing and workflow automation, with Wide Research for concurrent multi-agent work.",
    },
    region: "domestic",
    accent: "#111827",
    company: { zh: "Manus", en: "Manus" },
    badge: { zh: "⭐ 推荐", en: "⭐ Recommend" },
    tags: [
      { zh: "自主 Agent", en: "Autonomous" },
      { zh: "任务拆解", en: "Planning" },
      { zh: "多场景", en: "Multi-domain" },
    ],
  },
  {
    name: "Coze（扣子）",
    url: "https://www.coze.cn",
    category: "agent",
    desc: {
      zh: "字节的 AI Agent 搭建平台，提供可视化流程编排、知识库管理、插件市场与多渠道发布能力，零代码即可搭建功能完善的智能 Bot，大幅降低 AI 应用开发门槛。",
      en: "ByteDance's AI agent builder with visual workflow orchestration, knowledge base management, plugin marketplace and multi-channel publishing — build smart bots with zero code.",
    },
    region: "domestic",
    accent: "#7B61FF",
    company: { zh: "字节跳动", en: "ByteDance" },
    badge: { zh: "聚合平台", en: "Aggregator" },
    tags: [
      { zh: "可视化编排", en: "Visual" },
      { zh: "一键发布", en: "One-click" },
      { zh: "多渠道", en: "Multi-channel" },
    ],
  },
  {
    name: "百度搭子 DuMate",
    url: "https://www.dumate.cn",
    category: "office",
    desc: {
      zh: "百度的通用办公智能体（2026 年 WAIC 入选「镇馆之宝」），一句话即可完成全网搜索、文件处理、网页操作与跨应用调度，整合原文心快码能力，支持本地运行与文件夹级权限控制。",
      en: "Baidu's general office agent (a WAIC 2026 highlight) — one sentence for web search, file processing, browser operation and cross-app orchestration, absorbing the former Comate coding assistant, with local execution and folder-level permissions.",
    },
    region: "domestic",
    accent: "#3155E8",
    company: { zh: "百度", en: "Baidu" },
    badge: { zh: "🔥 热门", en: "🔥 Hot" },
    tags: [
      { zh: "办公智能体", en: "Office Agent" },
      { zh: "跨应用调度", en: "Cross-app" },
      { zh: "本地运行", en: "Local" },
    ],
  },
  {
    name: "豆包工作",
    url: "https://www.doubao.com/work",
    category: "office",
    desc: {
      zh: "字节 2026 年 8 月发布的办公 Agent 独立品牌，由飞书、扣子、TRAE 三条产品线整合而来，可在权限范围内直接读取飞书云文档、多维表格、群聊与会议纪要并交付完整成果。",
      en: "ByteDance's standalone office agent brand launched Aug 2026, built from Feishu, Coze and TRAE — reads Feishu docs, bitables, chats and meeting notes within permissions and delivers finished work.",
    },
    region: "domestic",
    accent: "#F5533D",
    company: { zh: "字节跳动", en: "ByteDance" },
    tags: [
      { zh: "办公 Agent", en: "Office Agent" },
      { zh: "飞书打通", en: "Feishu" },
      { zh: "成果交付", en: "Delivery" },
    ],
  },
  {
    name: "千问办公",
    url: "https://qwenwork.cn",
    category: "office",
    desc: {
      zh: "阿里巴巴的企业级 Agent 产品（QwenWork，2026 年 8 月公测），由 QoderWork、MuleRun 与悟空整合而来，同时支持桌面端 Agent、云端 Agent 与企业协同 Agent，可产出 PPT、网页与表格等实体交付物。",
      en: "Alibaba's enterprise agent product (QwenWork, public beta Aug 2026) formed from QoderWork, MuleRun and Wukong — supporting desktop, cloud and enterprise-collaboration agents that deliver slides, webpages and spreadsheets.",
    },
    region: "domestic",
    accent: "#7C5CFC",
    company: { zh: "阿里云", en: "Alibaba Cloud" },
    tags: [
      { zh: "企业 Agent", en: "Enterprise" },
      { zh: "多端协同", en: "Multi-device" },
      { zh: "办公交付", en: "Deliverables" },
    ],
  },
  {
    name: "WorkBuddy",
    url: "https://www.workbuddy.cn",
    logo: "/logos/www.workbuddy.cn.svg",
    category: "office",
    desc: {
      zh: "腾讯云的全场景 AI 办公工作台，用一句话委托即可自主规划、调用工具并交付 Word、Excel、PPT 与 PDF 成果，打通企业微信、腾讯文档、腾讯会议、QQ 邮箱等腾讯生态，与 CodeBuddy 共用账号体系。",
      en: "Tencent Cloud's all-scenario AI office workbench — delegate in one sentence and it plans, calls tools and delivers Word, Excel, PPT or PDF, connected to WeCom, Tencent Docs, Meeting and QQ Mail with the same account as CodeBuddy.",
    },
    region: "domestic",
    accent: "#14B8A6",
    company: { zh: "腾讯云", en: "Tencent Cloud" },
    badge: { zh: "🔥 热门", en: "🔥 Hot" },
    tags: [
      { zh: "办公自动化", en: "Office" },
      { zh: "腾讯生态", en: "Tencent Eco" },
      { zh: "成果交付", en: "Delivery" },
    ],
  },
  {
    name: "即梦",
    url: "https://dreamina.capcut.com",
    category: "image",
    desc: {
      zh: "字节旗下剪映团队打造的一站式 AI 创作平台，覆盖文生图、图生视频与智能剪辑，接入 Seedance 视频模型，与剪映深度联动，适合短视频创作者快速产出视觉素材。",
      en: "ByteDance's all-in-one AI creative platform from the CapCut team — text-to-image, image-to-video and smart editing, powered by the Seedance video model and deeply linked with CapCut.",
    },
    region: "domestic",
    accent: "#8B5CF6",
    company: { zh: "字节跳动", en: "ByteDance" },
    tags: [
      { zh: "一站式", en: "All-in-One" },
      { zh: "文生图", en: "Text-to-Image" },
      { zh: "图生视频", en: "Image-to-Video" },
    ],
  },
  {
    name: "通义万相",
    url: "https://tongyi.aliyun.com/wanxiang",
    category: "image",
    desc: {
      zh: "阿里云推出的文生图与图像编辑模型，擅长中国传统美学风格与商用设计素材生成，支持文字渲染与多轮精细化修改，满足品牌设计、电商与宣传物料的创意需求。",
      en: "Alibaba Cloud's text-to-image and editing model specializing in Chinese traditional aesthetics and commercial assets, with text rendering and iterative refinement for branding and e-commerce.",
    },
    region: "domestic",
    accent: "#5B4FE0",
    company: { zh: "阿里云", en: "Alibaba Cloud" },
    tags: [
      { zh: "文生图", en: "Text-to-Image" },
      { zh: "国风", en: "Chinese Style" },
      { zh: "商用素材", en: "Commercial" },
    ],
  },
  {
    name: "可灵",
    url: "https://klingai.com",
    category: "video",
    desc: {
      zh: "快手推出的文生视频大模型，以人物动作自然流畅、物理效果逼真著称，支持首尾帧控制与多镜头叙事，已向全球创作者开放，是国内视频生成领域的标杆产品。",
      en: "Kuaishou's text-to-video model known for natural character motion and lifelike physics, with keyframe control and multi-shot storytelling — a benchmark for Chinese video generation, open to global creators.",
    },
    region: "domestic",
    accent: "#FF5000",
    company: { zh: "快手", en: "Kuaishou" },
    tags: [
      { zh: "文生视频", en: "Text-to-Video" },
      { zh: "动作自然", en: "Lifelike" },
      { zh: "多镜头", en: "Multi-shot" },
    ],
  },
  {
    name: "海螺视频",
    url: "https://hailuoai.com",
    category: "video",
    desc: {
      zh: "MiniMax 的视频生成品牌，现由 MiniMax H3 全模态模型驱动，可统一理解文本、图像、视频与音频并输出带原生双声道音效的成片，最高支持 2K 15 秒，模型已开源。",
      en: "MiniMax's video brand now powered by the MiniMax H3 omni-modal model — understanding text, images, video and audio to output clips with native stereo sound, up to 2K/15s, with open weights.",
    },
    region: "domestic",
    accent: "#8B5CF6",
    company: { zh: "MiniMax", en: "MiniMax" },
    tags: [
      { zh: "文生视频", en: "Text-to-Video" },
      { zh: "原生音频", en: "Native Audio" },
      { zh: "模型开源", en: "Open Weights" },
    ],
  },
  {
    name: "魔搭 ModelScope",
    url: "https://www.modelscope.cn",
    category: "platform",
    desc: {
      zh: "阿里巴巴达摩院发起的开源模型社区，托管千问、DeepSeek、Kimi、MiniMax 等数万模型与数据集，提供免费在线推理、创空间（Studio）与模型微调能力，是国内规模最大的 AI 开源生态。",
      en: "Alibaba DAMO's open-source model community hosting tens of thousands of models and datasets such as Qwen, DeepSeek, Kimi and MiniMax, with free online inference, Studio demos and fine-tuning — China's largest AI open-source ecosystem.",
    },
    region: "domestic",
    accent: "#6750FF",
    company: { zh: "阿里巴巴", en: "Alibaba" },
    tags: [
      { zh: "开源社区", en: "Open Source" },
      { zh: "在线推理", en: "Inference" },
      { zh: "创空间", en: "Studio" },
    ],
  },
];
