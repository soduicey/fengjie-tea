# 后端 API 服务

凤杰茶叶管理系统 - Express.js 后端

## 本地开发

```bash
npm install
npm run dev
```

## 环境变量

创建 `.env` 文件：

```
MONGODB_URI=mongodb+srv://...
JWT_SECRET=your-secret-key
PORT=3000
```

## 部署到 Render

已配置 `render.yaml`，可直接在 Render 中导入仓库部署。

**必需环境变量：**
- `MONGODB_URI` - MongoDB Atlas 连接字符串
- `JWT_SECRET` - JWT 签名密钥
- `NODE_ENV` - 设为 `production`
