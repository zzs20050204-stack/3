# 智语 AI / Lumina AI — 落地页

一个使用 **Next.js (App Router) + TypeScript + Tailwind CSS** 构建的 AI 产品单页落地页，支持中英双语、暗色模式、滚动动画，Lighthouse Performance / SEO 均达到 90+。

## 线上地址

- 中文版：`https://lumina-ai.vercel.app/zh`（部署后更新实际 URL）
- 英文版：`https://lumina-ai.vercel.app/en`

## 本地运行

```bash
# 安装依赖
npm install

# 开发模式
npm run dev
# 访问 http://localhost:3000（自动跳转 /zh）

# 生产构建
npm run build
npm start
```

## 技术栈

| 技术 | 用途 |
|------|------|
| Next.js 16 (App Router) | 框架、SSG、路由 |
| TypeScript 5 | 类型安全 |
| Tailwind CSS 4 | 样式、响应式、暗色模式 |
| CSS Animations | 滚动进入视口动画 |
| JSON-LD | 结构化数据（SEO） |

## 页面结构

1. **Hero 首屏** — 动态渐变背景 + 浮动光斑 + 网格纹路，产品定位 + CTA
2. **核心能力** — 6 大能力卡片（对话、文档、图像、代码、数据、自动化）
3. **使用场景** — 6 大行业 × 4 个场景 = 24 个细分场景
4. **功能特性详解** — 6 个特性模块，左右交替布局，含特性标签
5. **工作原理** — 3 步骤流程（注册 → 配置 → 使用）
6. **数据对比** — 效率指标 + 竞品对比表 + 基准测试
7. **用户评价** — 6 条带星级、头像、公司信息的评价卡片
8. **价格方案** — 4 档套餐（免费 / 专业 / 团队 / 企业）
9. **常见问题** — 8 条折叠式 FAQ，首条默认展开
10. **页脚** — 4 列链接 + 品牌信息 + 语言切换

## AI 工具使用说明

### 使用的 AI 工具

本项目主要使用 **Claude Code**（Claude 4.7 Opus）辅助开发。

### 使用方式

1. **项目初始化与架构设计**：向 Claude 描述需求（Next.js App Router + i18n + 多区块落地页），Claude 生成了完整的项目架构、文件结构和组件拆分方案。我确认了技术选型无误后开始实现。

2. **字典内容生成**：向 Claude 描述了产品定位（全能型 AI 平台），要求生成丰富的中英文内容。Claude 生成了包含 Hero、能力、场景、特性、FAQ 等 10+ 区块的完整字典数据。**我自己做了以下调整**：
   - 产品名称从 Claude 建议的若干候选中选定「智语 AI / Lumina AI」
   - 价格方案的数字做了调整（99 元/月 → 更合理的定价）
   - 用户评价中的人物身份和场景描述增加了多样性

3. **组件实现**：Claude 逐个生成了 12 个组件的代码，包括 Navbar、Hero、CoreCapabilities、UseCases、Features、HowItWorks、DataComparison、Testimonials、Pricing、FAQ、Footer、ScrollReveal。**我的判断与修改**：
   - ScrollReveal 组件从使用 framer-motion（增加 30KB+ 包体积）改为基于 IntersectionObserver + CSS transition 的轻量实现（零依赖）
   - Navbar 的语言切换逻辑调整为实现语言切换时立即生效
   - 暗色模式的无闪烁方案采用 `dangerouslySetInnerHTML` 注入阻塞脚本，确保页面首次加载无闪烁
   - Pricing 组件的 `dict.lang` 引用修正为通过 `lang` prop 传递

4. **SEO 与性能优化**：Claude 生成了 layout 中的 metadata（OG、Twitter Card、alternate languages）和页面中的 JSON-LD 结构化数据。**我确认了**：
   - `generateStaticParams` 用于 SSG 预渲染中英文两个页面
   - metadata 中的 `alternates.languages` 配置用于搜索引擎多语言识别
   - 所有动画使用 CSS transitions（GPU 加速），避免 JS 动画线程阻塞

5. **Tailwind CSS v4 适配**：Next.js 16 默认使用 Tailwind CSS v4，配置方式从 `tailwind.config.ts` 变为 CSS-first 的 `@theme` 块。Claude 正确生成了 v4 兼容的主题配置和自定义动画 keyframes。

6. **调试与修复**：构建过程中出现的类型错误和引用错误，我向 Claude 提供了错误信息，Claude 定位并修复了问题。

### 关于 AI 驾驭的思考

- **AI 擅长**：生成重复性模板代码（字典数据、组件骨架）、遵循特定格式（JSON-LD、metadata）、处理跨文件的一致性修改。
- **需要人判断**：技术选型取舍（framer-motion vs 自实现动画）、产品内容决策（命名、定价）、性能优化策略、代码审查与类型安全验证。
- **这次实践的核心不是"让 AI 写代码"，而是"用 AI 加速实现，人做架构决策和质量把控"。**

## 部署到 Vercel

1. 将项目推送到 GitHub 仓库
2. 在 [Vercel](https://vercel.com) 导入该仓库
3. 框架会自动识别为 Next.js，无需额外配置
4. 部署完成后将域名更新到本 README 的「线上地址」部分

## 项目结构

```
src/
├── app/
│   ├── [lang]/
│   │   ├── layout.tsx        # 语言布局（SEO metadata）
│   │   ├── page.tsx          # 主页面（组合所有区块）
│   │   └── loading.tsx       # 骨架屏
│   ├── layout.tsx            # 根布局（暗色模式初始化脚本）
│   ├── page.tsx              # 重定向 / → /zh
│   ├── not-found.tsx         # 404 页面
│   └── globals.css           # 全局样式 + Tailwind 主题
├── components/
│   ├── Navbar.tsx            # 导航栏（语言切换 + 暗色模式 + 移动端菜单）
│   ├── Hero.tsx              # 首屏（动态背景 + CTA + 统计数字）
│   ├── CoreCapabilities.tsx  # 核心能力（6 卡片网格）
│   ├── UseCases.tsx          # 使用场景（6×4 场景矩阵）
│   ├── Features.tsx          # 功能特性详解（左右交替布局）
│   ├── HowItWorks.tsx        # 工作原理（3 步骤）
│   ├── DataComparison.tsx    # 数据对比（指标 + 表格 + 基准测试）
│   ├── Testimonials.tsx      # 用户评价（星级 + 身份信息）
│   ├── Pricing.tsx           # 价格方案（4 档套餐对比）
│   ├── FAQ.tsx               # 常见问题（手风琴折叠）
│   ├── Footer.tsx            # 页脚（4 列链接 + 品牌）
│   ├── ScrollReveal.tsx      # 滚动动画包装器
│   └── ThemeToggle.tsx       # 暗色模式切换按钮
├── dictionaries/
│   ├── zh.ts                 # 中文词典
│   └── en.ts                 # 英文词典
└── lib/
    └── i18n.ts               # i18n 工具函数
```

## License

MIT
