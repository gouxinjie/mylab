# mylab

> 个人技术与项目展示网站。集中展示与归档我维护的各类 Web 应用、平台与工具，并支持中英文双语浏览。


## 站点预览

下面是本站点自身的界面截图。

### 首页

![mylab 首页](imgs/home.png)

### 项目列表页

![mylab 项目列表](imgs/项目.png)

### 关于页

![mylab 关于页](imgs/关于.png)

## 技术栈与部署

### 技术栈

- **框架**：Next.js 16（App Router）
- **前端**：React 19 + TypeScript
- **样式**：SCSS Modules + TailwindCSS（CSS Variables 双主题）
- **国际化**：next-intl 中/英多语言
- **内容渲染**：react-markdown + rehype + remark-gfm + mermaid（代码高亮与流程图）

### 部署信息

- **仓库地址**：https://github.com/gouxinjie/mylab
- **部署路径**：/var/www/mylab
- **镜像仓库**：crpi-5ue84w8rjgqxg0s0.cn-shanghai.personal.cr.aliyuncs.com/gouxinjie/mylab:latest（阿里云 ACR 新版个人版）
- **启动方式**：Docker Compose 双容器（app + nginx）→ 宿主 Nginx 反代到 127.0.0.1:3500，GitHub Actions 自动构建与部署
- **端口**：nginx 容器 80 → 宿主 3500，app 仅内网 3500，宿主 Nginx 对外 80
- **访问**：http://gouxinjie.com
- **CI/CD**：GitHub Actions（push master 触发 docker build → push 阿里云 ACR → SCP 上传 → ECS 登录 ACR 后 docker compose pull + up -d）

## 收录项目

本站当前收录并展示以下 15 个项目：

| 项目 | 简述 | 链接 |
| --- | --- | --- |
| mylab | 个人技术与项目展示网站 | [仓库](https://github.com/gouxinjie/mylab) · [线上](https://www.gouxinjie.com) |
| blog | 我的技术博客系统 | [仓库](https://github.com/gouxinjie/gouxinjie.github.io) · [线上](http://blog.gouxinjie.com/) |
| prompt | Image2 图片提示词案例平台 | [仓库](https://github.com/gouxinjie/prompt-template-studio) · [线上](http://prompt.gouxinjie.com) |
| deepxinjie | 企业级 AI 聊天网站 | [仓库](https://github.com/gouxinjie/deepxinjie) · [线上](http://chat.gouxinjie.com) |
| xuanji | 融合三维浑天仪星盘的移动端黄历应用 | [仓库](https://github.com/gouxinjie/xuanji-almanac) · [线上](http://xuanji.gouxinjie.com) |
| weekly | 以周为单位的工作记录工具 | [仓库](https://github.com/gouxinjie/weekly) · [线上](http://weekly.gouxinjie.com) |
| ai-toolkit-map | AI 工具全景交互地图 | [仓库](https://github.com/gouxinjie/ai-toolkit-map) · [线上](http://aihot.gouxinjie.com) |
| archive | 我的个人档案管理系统 | [仓库](https://github.com/gouxinjie/archive) · [线上](http://archive.gouxinjie.com) |
| genshin-map | 基于 CanvasKit 的丝滑原神地图 | [仓库](https://github.com/qiuxiang/ky-genshin-map) · [线上](http://yuanshen.gouxinjie.com) |
| compress-imgs | 我的个人在线图片压缩工具 | [仓库](https://github.com/gouxinjie/compress-imgs) · [线上](http://compress-imgs.gouxinjie.com) |
| codeview | 我的个人 GitHub 数据可视化看板 | [仓库](https://github.com/gouxinjie/codeview) · [线上](http://codeview.gouxinjie.com/) |
| weather-dashboard | 我的天气可视化大屏 | [仓库](https://github.com/gouxinjie/weather-dashboard) · [线上](http://weather.gouxinjie.com) |
| gouxinjie | GitHub 个人主页介绍页面 | [主页](https://github.com/gouxinjie) |
| it-project-console | 企业 IT 项目交付与资源统一管理平台（未发布） | [仓库](https://github.com/gouxinjie/it-project-console) |
| animated-login-react | 交互式动画登录页示例 | [仓库](https://github.com/gouxinjie/animatedLogin-react) · [线上](https://login.gouxinjie.com) |

## 本地开发

```bash
# 安装依赖（项目统一使用 pnpm）
pnpm install

# 启动开发服务器
pnpm dev

# 构建生产版本
pnpm build
```

## 图片资源与 OSS 加速

站点图片集中存放在 `public/images/`（文章配图 `ai/`、项目封面 `project-cover/`）。配置 OSS 后，代码中的 `/images/xxx.png` 会由 `utils/oss.ts` 的 `assetUrl()` 统一转换为 OSS 绝对地址；未配置时自动回退为本地路径，本地开发不受影响。

```bash
# 1. 复制环境变量示例，并填写 OSS 配置（详见 .env.example）
cp .env.example .env.local

# 2. 上传图片到 OSS（增量同步：内容一致的对象自动跳过）
pnpm uploadOss

# 3. 预演（不实际上传）与强制覆盖
pnpm uploadOss -- --dry-run
pnpm uploadOss -- --force
# 4. 更换对象键前缀（默认 images，与本地 /images 路径对应）
pnpm uploadOss -- --prefix=images
```

> 更换封面图后请重命名文件（如 `prompt-v3.png`）并同步更新引用，否则 OSS 一年强缓存与 next/image 优化缓存会命中旧图。

## 目录结构

```
app/            页面与路由（Next.js App Router）
components/     组件（commons 公共组件 / business 业务组件）
lib/            数据、工具与配置（如项目数据集 projects.ts）
styles/         全局样式、变量与混入
public/         静态资源（图标、背景、项目封面等）
imgs/           站点界面截图（首页 / 项目页 / 关于页）
```

## 开源协议

本项目基于 [MIT 协议](LICENSE) 开源，可自由使用、修改与分发。

