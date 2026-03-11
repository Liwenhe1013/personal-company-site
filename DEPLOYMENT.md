# 🚀 一键部署指南

## 方法一：使用部署脚本（推荐）

### 步骤1：运行部署脚本
```bash
cd /Users/liwenhe/.openclaw/workspace/personal-company-site
./deploy.sh
```

### 步骤2：按照脚本提示操作
1. 输入GitHub用户名（默认：poolenatalie09）
2. 输入仓库名（默认：personal-company-site）
3. 使用GitHub Token作为密码推送

### 步骤3：访问Vercel部署
脚本完成后，访问链接：
```
https://vercel.com/new/clone?repository-url=https://github.com/poolenatalie09/personal-company-site
```

## 方法二：手动部署

### 1. 创建GitHub仓库
```bash
# 初始化Git
git init
git add .
git commit -m "初始提交"

# 连接到GitHub
git remote add origin https://github.com/poolenatalie09/personal-company-site.git
git branch -M main
git push -u origin main
```

### 2. Vercel部署
1. 访问：https://vercel.com
2. 使用GitHub登录
3. 点击 "New Project"
4. 选择 "personal-company-site" 仓库
5. 点击 "Deploy"

### 3. 配置数据库（免费）
在Vercel项目设置中：
1. 进入 "Storage" → "Create Database"
2. 选择 "PostgreSQL"
3. 点击 "Create"
4. 自动配置 `DATABASE_URL` 环境变量

### 4. 运行数据库迁移
```bash
# 安装Vercel CLI
npm i -g vercel

# 连接到项目
vercel link

# 拉取环境变量
vercel env pull

# 运行数据库迁移
npx prisma db push
```

## 🌐 访问您的网站

部署完成后，您的网站将在：
```
https://personal-company-site.vercel.app
```

## 🔧 后续管理

### 更新内容
```bash
# 修改内容后
git add .
git commit -m "更新内容"
git push

# Vercel会自动重新部署
```

### 查看部署日志
1. 访问 Vercel Dashboard
2. 选择您的项目
3. 查看 "Deployments"

### 自定义域名（可选）
1. 在Vercel项目设置中点击 "Domains"
2. 添加您的域名（如：liwenhe.com）
3. 按照指引配置DNS

## 📞 遇到问题？

### 常见问题
1. **GitHub推送失败**
   - 检查网络连接
   - 使用GitHub Token作为密码
   - 确认仓库权限

2. **Vercel部署失败**
   - 检查环境变量配置
   - 查看部署日志
   - 确保 `package.json` 正确

3. **数据库连接失败**
   - 确认 `DATABASE_URL` 正确
   - 检查Vercel Postgres状态
   - 运行 `npx prisma db push`

### 获取帮助
- Vercel文档：https://vercel.com/docs
- Prisma文档：https://www.prisma.io/docs
- Next.js文档：https://nextjs.org/docs

## 🎉 完成！

您的个人公司网站现已部署完成。开始添加您的内容吧！