#!/bin/bash

echo "📤 推送到GitHub"
echo "================"

echo "请先完成以下步骤："
echo ""
echo "1. 创建GitHub仓库"
echo "   访问：https://github.com/new"
echo "   仓库名：personal-company-site"
echo "   描述：个人即公司 - 李文赫的个人网站"
echo "   不要初始化README"
echo ""
echo "2. 获取GitHub Token"
echo "   访问：https://github.com/settings/tokens"
echo "   生成token，勾选 'repo' 权限"
echo ""
echo "3. 输入您的GitHub Token："
read -s TOKEN

if [ -z "$TOKEN" ]; then
    echo "❌ 未输入Token"
    exit 1
fi

echo ""
echo "正在推送到GitHub..."

# 推送代码
git push https://${TOKEN}@github.com/poolenatalie09/personal-company-site.git main

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ 推送成功！"
    echo ""
    echo "🎉 下一步：Vercel部署"
    echo "====================="
    echo "请立即访问："
    echo "https://vercel.com/new/clone?repository-url=https://github.com/poolenatalie09/personal-company-site"
    echo ""
    echo "部署完成后，配置域名：wenhehub.com"
else
    echo ""
    echo "❌ 推送失败"
    echo "请检查："
    echo "1. Token是否正确"
    echo "2. 仓库是否已创建"
    echo "3. 网络连接"
fi