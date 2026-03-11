#!/bin/bash

echo "🚀 个人公司网站一键部署脚本"
echo "=============================="

# 检查Git
if ! command -v git &> /dev/null; then
    echo "❌ Git未安装，请先安装Git"
    exit 1
fi

echo "1. 检查当前目录..."
if [ ! -f "package.json" ]; then
    echo "❌ 请在项目根目录运行此脚本"
    exit 1
fi

echo "✅ 项目目录正确"

echo ""
echo "2. 初始化Git仓库..."
git init
git add .
git commit -m "初始提交：个人公司网站"

echo ""
echo "3. 连接到GitHub..."
echo "请输入GitHub用户名（默认为：poolenatalie09）："
read -r github_user
github_user=${github_user:-poolenatalie09}

echo "请输入仓库名（默认为：personal-company-site）："
read -r repo_name
repo_name=${repo_name:-personal-company-site}

git remote add origin "https://github.com/${github_user}/${repo_name}.git"
git branch -M main

echo ""
echo "4. 推送到GitHub..."
echo "提示：如果要求输入密码，请使用GitHub Personal Access Token"
echo "获取Token：https://github.com/settings/tokens"
echo ""
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ GitHub仓库创建成功！"
    echo ""
    echo "5. 下一步：Vercel部署"
    echo "=============================="
    echo "请访问：https://vercel.com/new"
    echo "或直接点击：https://vercel.com/new/clone?repository-url=https://github.com/${github_user}/${repo_name}"
    echo ""
    echo "部署步骤："
    echo "1. 使用GitHub登录Vercel"
    echo "2. 导入 ${github_user}/${repo_name} 仓库"
    echo "3. 点击 Deploy"
    echo "4. 配置环境变量（使用Vercel Postgres）"
    echo "5. 访问您的网站！"
    echo ""
    echo "🌐 您的网站将部署在：https://${repo_name}.vercel.app"
else
    echo ""
    echo "❌ GitHub推送失败"
    echo "请手动执行："
    echo "  git push -u origin main"
    echo "或访问：https://github.com/new 创建仓库"
fi