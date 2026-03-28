# 前端管理界面

凤杰茶叶管理系统 - Vue 3 前端

## 本地开发

```bash
npm install
npm run dev
```

## 构建生产版本

```bash
npm run build
```

## 环境变量

创建 `.env` 文件：

```
VITE_API_BASE_URL=http://localhost:3000/api
```

生产环境创建 `.env.production`：

```
VITE_API_BASE_URL=https://your-api.onrender.com/api
```

## 部署到 Vercel

已配置 `vercel.json`，支持 SPA 路由。

**必需环境变量：**
- `VITE_API_BASE_URL` - 后端 API 地址
