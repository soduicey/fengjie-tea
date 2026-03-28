#!/bin/bash

# 凤杰茶叶管理系统 - 本地开发启动脚本

echo "🍵 凤杰茶叶管理系统 - 本地开发启动"
echo "================================"

# 检查 Node.js
if ! command -v node &> /dev/null; then
    echo "❌ 未找到 Node.js，请先安装 Node.js 16+"
    exit 1
fi

echo "✅ Node.js 版本: $(node -v)"

# 启动后端
echo ""
echo "📦 启动后端服务..."
cd backend
cp .env.example .env
echo "⚠️  请编辑 backend/.env 文件，填入 MongoDB 连接信息"
echo "按 Enter 继续..."
read

npm install
npm run dev &
BACKEND_PID=$!

# 启动前端
echo ""
echo "🎨 启动前端服务..."
cd ../frontend
cp .env.example .env
npm install
npm run dev &
FRONTEND_PID=$!

echo ""
echo "✅ 服务已启动！"
echo "📱 前端: http://localhost:5173"
echo "🔌 后端: http://localhost:3000"
echo ""
echo "按 Ctrl+C 停止所有服务"

# 等待进程
wait $BACKEND_PID $FRONTEND_PID
