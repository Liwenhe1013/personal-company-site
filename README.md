# 个人公司网站

基于"个人即公司"理念的个人网站，记录发展历程、项目成果与知识沉淀。

## 🚀 快速开始

### 1. 本地开发
```bash
# 安装依赖
npm install

# 设置环境变量
cp .env.example .env.local
# 编辑 .env.local 文件，配置数据库连接

# 初始化数据库
npx prisma db push

# 启动开发服务器
npm run dev
```

### 2. 一键部署到 Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/personal-company-site)

## 📁 项目结构

```
app/                    # Next.js App Router
├── (site)/            # 主站页面
│   ├── page.tsx      # 首页
│   ├── journey/      # 发展历程
│   ├── writing/      # 文章
│   ├── projects/     # 项目
│   ├── reports/      # 年度报告
│   ├── about/        # 关于
│   └── contact/      # 联系
├── api/              # API 路由
└── layout.tsx        # 根布局

content/              # MDX 内容文件
├── stages/          # 阶段定义
├── posts/           # 文章
├── projects/        # 项目
└── reports/         # 年度报告

prisma/              # 数据库配置
└── schema.prisma    # 数据模型
```

## 🎯 核心特性

### 1. 阶段驱动的内容组织
- 所有内容都归属于特定发展阶段
- 阶段是网站的主索引
- 完整的阶段演化时间线

### 2. 内容类型
- **文章**：思考、研究、方法论
- **项目**：研究项目、技术项目、学习项目
- **年度报告**：年度总结与反思
- **知识条目**：长期沉淀的知识

### 3. 技术栈
- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Prisma** + **PostgreSQL**
- **MDX** 内容系统

## 🔧 开发指南

### 添加新内容
1. 在 `content/` 对应目录创建 MDX 文件
2. 运行同步脚本：`npm run content:sync`
3. 内容会自动导入数据库并生成页面

### 数据库管理
```bash
# 查看数据库
npx prisma studio

# 生成 Prisma 客户端
npx prisma generate

# 更新数据库结构
npx prisma db push
```

## 🚢 部署

### Vercel 部署（推荐）
1. 推送代码到 GitHub
2. 在 Vercel 导入项目
3. 配置环境变量
4. 自动部署完成

### 环境变量
```bash
DATABASE_URL=postgresql://...
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

## 📈 后续计划

### Phase 1 (已完成)
- [x] 基础页面结构
- [x] 阶段时间线
- [x] 内容展示页面
- [x] 响应式设计

### Phase 2 (进行中)
- [ ] MDX 内容系统集成
- [ ] 站内搜索
- [ ] 内容管理后台
- [ ] OpenClaw AI 集成

### Phase 3 (规划中)
- [ ] 多语言支持
- [ ] 高级数据分析
- [ ] 移动端应用
- [ ] API 文档

## 📄 许可证

MIT License