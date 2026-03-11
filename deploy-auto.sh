#!/bin/bash

echo "🚀 个人公司网站自动部署脚本"
echo "=============================="
echo "GitHub用户: poolenatalie09"
echo "仓库名称: personal-company-site"
echo "自定义域名: wenhehub.com"
echo ""

# 检查Git
if ! command -v git &> /dev/null; then
    echo "❌ Git未安装"
    exit 1
fi

echo "1. 初始化Git仓库..."
if [ ! -d ".git" ]; then
    git init
    git add .
    git commit -m "初始提交：个人公司网站 - $(date '+%Y-%m-%d %H:%M:%S')"
    echo "✅ Git初始化完成"
else
    echo "⚠️  Git已初始化，跳过"
fi

echo ""
echo "2. 连接到GitHub仓库..."
GITHUB_USER="poolenatalie09"
REPO_NAME="personal-company-site"

# 检查是否已连接远程仓库
if ! git remote | grep -q origin; then
    git remote add origin "https://github.com/${GITHUB_USER}/${REPO_NAME}.git"
    echo "✅ 已添加远程仓库"
else
    echo "⚠️  远程仓库已存在，跳过"
fi

# 设置分支
git branch -M main

echo ""
echo "3. 推送到GitHub..."
echo "提示：如果要求输入密码，请使用GitHub Personal Access Token"
echo "获取Token：https://github.com/settings/tokens"
echo ""

# 尝试推送
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ GitHub推送成功！"
    echo ""
    echo "4. 下一步：Vercel部署"
    echo "=============================="
    echo "请立即访问以下链接完成部署："
    echo ""
    echo "🔗 Vercel一键部署："
    echo "https://vercel.com/new/clone?repository-url=https://github.com/${GITHUB_USER}/${REPO_NAME}"
    echo ""
    echo "📝 部署步骤："
    echo "1. 使用GitHub登录Vercel"
    echo "2. 点击 'Import' 导入仓库"
    echo "3. 项目名称：${REPO_NAME}"
    echo "4. 框架：Next.js（自动检测）"
    echo "5. 点击 'Deploy'"
    echo ""
    echo "🌐 部署完成后："
    echo "1. 访问：https://${REPO_NAME}.vercel.app"
    echo "2. 在Vercel设置中添加自定义域名：wenhehub.com"
    echo "3. 在域名注册商处配置DNS"
    echo ""
    echo "🔧 域名配置指南："
    echo "1. 登录域名注册商（如阿里云、腾讯云）"
    echo "2. 添加DNS记录："
    echo "   类型：CNAME"
    echo "   主机：@ 或 www"
    echo "   值：cname.vercel-dns.com"
    echo "3. 在Vercel中添加域名：wenhehub.com"
    echo ""
    echo "📊 预计时间："
    echo "- Vercel部署：2-3分钟"
    echo "- DNS生效：5-30分钟"
    echo "- 总计：10分钟内网站上线"
else
    echo ""
    echo "❌ GitHub推送失败"
    echo ""
    echo "💡 解决方案："
    echo "1. 手动创建GitHub仓库："
    echo "   访问：https://github.com/new"
    echo "   仓库名：${REPO_NAME}"
    echo "   描述：个人即公司 - 李文赫的个人网站"
    echo ""
    echo "2. 手动推送命令："
    echo "   git push -u origin main"
    echo ""
    echo "3. 或使用HTTPS推送："
    echo "   git push https://<token>@github.com/${GITHUB_USER}/${REPO_NAME}.git main"
fi