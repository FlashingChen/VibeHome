<div align="center">

# 🎬 VibeHome

**电影感的滚动驱动个人主页，与你一起 Vibe。**

[![License: MIT](https://img.shields.io/badge/License-MIT-cyan.svg)](https://opensource.org/licenses/MIT)
[![React](https://img.shields.io/badge/React-19-61dafb.svg)](https://react.dev)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-4-38bdf8.svg)](https://tailwindcss.com)
[![Motion](https://img.shields.io/badge/Motion-Framer-purple.svg)](https://motion.dev)

中文 | [**English**](./README.md)

---

*你的故事，滚动之间，被感知，被铭记。*

<img width="100%" src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1400&q=80" alt="VibeHome 预览" style="border-radius: 16px; border: 1px solid rgba(255,255,255,0.1);" />

</div>

---

## ✨ 为什么选 VibeHome？

大多数个人主页……**静态**。无聊。一张照片、几行文字、几个链接。哈欠。

VibeHome 不一样：

| 特性 | 体验感 |
|------|--------|
| 🎥 **电影感开场** | 你的头像随滚动漂浮、缩小、变形——像电影片头 |
| 🌊 **视差项目展示** | 双列交错滚动，悬浮揭示卡片 |
| 🏆 **荣誉网格** | 带微妙光晕悬浮动画的卡片 |
| 📈 **里程碑时间轴** | 滚动激活的时间轴，带发光进度线 |
| 🎨 **氛围设计** | 漂浮光斑、渐变叠加、毛玻璃——你的页面会*呼吸* |
| ⚡ **丝滑流畅** | Lenis 驱动，如丝般顺滑的滚动体验 |
| 📝 **一个配置文件** | 所有信息在 `site.config.json` 中——零代码编辑 |

---

## 🚀 快速开始

### 前置要求

- [Node.js](https://nodejs.org/) ≥ 18
- npm / pnpm / yarn

### 1. 克隆 & 安装

```bash
git clone https://github.com/FlashingChen2024/VibeHome.git
cd VibeHome
npm install
```

### 2. 编辑配置

打开 `site.config.json`，填入你的信息——这是你**唯一需要修改的文件**：

```json
{
  "site": {
    "title": "Alex Chen - 个人主页",
    "pageTitle": "Alex Chen 的个人主页"
  },
  "profile": {
    "name": "Alex Chen",
    "avatar": "https://github.com/alexchen.png",
    "fallbackAvatar": "https://picsum.photos/seed/alex/400/400",
    "tags": ["全栈探索者", "设计爱好者", "开源贡献者"],
    ...
  }
}
```

### 3. 运行 & 预览

```bash
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000)——你的电影感主页活了！🎉

### 4. 构建生产版本

```bash
npm run build
```

将 `dist/` 文件夹部署到任意静态托管平台（Vercel、Netlify、Cloudflare Pages、GitHub Pages……）。

---

## 📖 完整配置指南

魔法发生在 **`site.config.json`** 中，以下是详细说明：

### 🌐 站点信息

```json
"site": {
  "title": "Your Name - 个人主页",
  "pageTitle": "Your Name 的个人主页"
}
```

| 字段 | 说明 |
|------|------|
| `title` | 用于元数据 / SEO |
| `pageTitle` | 浏览器标签页标题 |

### 👤 个人信息（首屏区）

```json
"profile": {
  "name": "Your Name",
  "avatar": "https://github.com/your-username.png",
  "fallbackAvatar": "https://picsum.photos/seed/default/400/400",
  "tags": ["标签一", "标签二", "标签三"],
  "viewpoint": {
    "quote": "\"在这里写下你的核心信念...\"",
    "paragraphs": ["第一段自我介绍...", "第二段兴趣爱好..."]
  }
}
```

| 字段 | 说明 |
|------|------|
| `name` | 显示为巨大的首屏标题 |
| `avatar` | 头像图片 URL（显示在发光圆环中） |
| `fallbackAvatar` | 头像加载失败时的备用图片 |
| `tags` | 身份标签数组，显示在名字下方（以 `/` 分隔） |
| `viewpoint.quote` | 核心信念引用——支持 HTML 标签实现样式 |
| `viewpoint.paragraphs` | 1–2 段自我介绍 |

> 💡 **提示**：`quote` 字段支持原始 HTML！你可以使用 `<span class="...">` 添加渐变高亮，就像默认模板那样。

### 🛠️ 项目展示

```json
"projects": [
  {
    "title": "项目名称",
    "desc": "项目简短描述",
    "link": "https://example.com/project",
    "platform": "WEB APP",
    "img": "https://images.unsplash.com/photo-xxx?auto=format&fit=crop&w=800&q=80"
  }
]
```

| 字段 | 说明 |
|------|------|
| `title` | 项目名称（大号衬线字体标题） |
| `desc` | 悬浮时显示的简短描述 |
| `link` | 点击跳转 URL |
| `platform` | 标签徽章文字（如 `WEB APP`、`GITHUB`、`AI AGENT`） |
| `img` | 背景图片 URL——推荐使用 Unsplash 或自己的截图 |

> 🎨 **图片建议**：使用**深色调**或**氛围感**的图片效果最佳——叠加效果在暗色高对比度照片上表现最好。

### 🏆 荣誉展示

```json
"honors": [
  {
    "title": "荣誉名称",
    "subtitle": "荣誉类别",
    "date": "2026/04",
    "icon": "star",
    "color": "text-purple-400"
  }
]
```

| 字段 | 说明 |
|------|------|
| `title` | 荣誉名称 |
| `subtitle` | 类别或背景说明 |
| `date` | 日期字符串 |
| `icon` | 图标类型：`"star"`、`"trophy"` 或 `"medal"` |
| `color` | 图标的 Tailwind 文字颜色类名 |

### 📅 里程碑

```json
"milestones": [
  { "date": "2026 / 04", "title": "里程碑一", "desc": "发生了什么..." }
]
```

以动画垂直时间轴展示。想加多少都行——发光线条随滚动生长。

### 🦶 页脚

```json
"footer": {
  "slogan": "Keep<br/><span class=\"...\">Hacking.</span>",
  "tags": ["Tag1", "Tag2", "Tag3"],
  "socials": [
    { "label": "GITHUB / @your-username", "url": "https://github.com/your-username" }
  ],
  "contacts": [
    { "label": "HELLO@EXAMPLE.COM", "url": "mailto:hello@example.com" }
  ],
  "location": "Your City · Your Country",
  "copyright": "© 2026 YOUR NAME.",
  "watermark": "Your School / Your Focus"
}
```

| 字段 | 说明 |
|------|------|
| `slogan` | 页脚大标语——支持 HTML |
| `tags` | 技能 / 身份标签 |
| `socials` | 社交链接及显示文本 |
| `contacts` | 邮箱或联系方式链接 |
| `location` | 带 📍 图标的所在地 |
| `copyright` | 版权文字 |
| `watermark` | 页面最底部巨大的淡色水印文字 |

---

## 🎨 自定义技巧

### 更改主题色

编辑 `src/index.css` 中的 `@theme` 块：

```css
@theme {
  --color-accent: #00f0ff;    /* 主色调（青色） */
  --color-accent-2: #7000ff;  /* 辅助色（紫色） */
}
```

### 更改字体

```css
@theme {
  --font-serif: "Georgia", serif;
  --font-sans: "Inter", -apple-system, BlinkMacSystemFont, sans-serif;
  --font-mono: "JetBrains Mono", "Roboto Mono", monospace;
}
```

### 使用自己的图片

将 Unsplash URL 替换为你的图片。视觉效果最佳实践：
- 使用**深色调**或**氛围感**的图片
- 推荐宽高比：**4:3**
- 推荐宽度：**800px+**

---

## 🧩 技术栈

| 技术 | 用途 |
|------|------|
| [React 19](https://react.dev) | UI 框架 |
| [Tailwind CSS 4](https://tailwindcss.com) | 原子化 CSS 样式 |
| [Motion](https://motion.dev) | 滚动动画与过渡 |
| [Lenis](https://lenis.darkroom.engineering) | 平滑滚动引擎 |
| [Lucide](https://lucide.dev) | 图标库 |
| [Vite](https://vite.dev) | 构建工具 |

---

## 📁 项目结构

```
VibeHome/
├── site.config.json    ← 🎯 你唯一需要编辑的文件
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
└── src/
    ├── main.tsx         入口文件
    ├── App.tsx          所有组件
    └── index.css        主题与全局样式
```

---

## 🌍 部署

### Vercel（推荐）

```bash
npm i -g vercel
vercel
```

### Netlify

```bash
npm run build
# 上传 dist/ 文件夹
```

### GitHub Pages

```bash
npm run build
# 将 dist/ 推送到 gh-pages 分支
```

### Cloudflare Pages / 任意静态托管

构建命令设为 `npm run build`，输出目录设为 `dist/` 即可。

---

## 🤝 参与贡献

欢迎贡献！你可以：

1. 🍴 Fork 本仓库
2. 🌿 创建功能分支 (`git checkout -b feature/amazing-feature`)
3. 💾 提交修改 (`git commit -m 'Add amazing feature'`)
4. 📤 推送到分支 (`git push origin feature/amazing-feature`)
5. 🎉 发起 Pull Request

---

## 📄 许可证

本项目基于 **MIT 许可证** 开源——可自由使用、修改和分发。

> 🙏 一个小小的请求：请保留页面底部的 **"Built with VibeHome"** 链接。这是一个小小的署名，对我们意义重大！💜

---

<div align="center">

**由 [FlashingChen](https://github.com/FlashingChen2024) 用 💜 打造**

*Vibe 它，Ship 它，拥有它。* 🚀

</div>
