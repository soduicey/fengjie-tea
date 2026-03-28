# 凤杰茶叶生产销售管理系统 - 部署指南

## 📋 快速开始

### 本地开发

#### 1. 环境要求
- Node.js 16+
- MongoDB 本地实例或 MongoDB Atlas 账号

#### 2. 后端配置

```bash
cd backend
cp .env.example .env
```

编辑 `.env` 文件：
```
PORT=3000
MONGODB_URI=mongodb://localhost:27017/fengjie_tea
JWT_SECRET=your-secret-key-change-this
NODE_ENV=development
```

#### 3. 启动后端

```bash
cd backend
npm install
npm run dev
```

后端运行在 `http://localhost:3000`

#### 4. 前端配置

```bash
cd frontend
cp .env.example .env
```

编辑 `.env` 文件：
```
VITE_API_BASE_URL=http://localhost:3000
```

#### 5. 启动前端

```bash
cd frontend
npm install
npm run dev
```

前端运行在 `http://localhost:5173`

#### 6. 首次使用

1. 访问 `http://localhost:5173`
2. 点击"注册新账号"创建管理员账号
3. 使用账号登录系统

---

## ☁️ 云端部署

### 方案一：Railway + MongoDB Atlas（推荐）

#### 步骤 1：准备 MongoDB

1. 访问 [MongoDB Atlas](https://www.mongodb.com/atlas)
2. 注册账号（免费额度 512MB）
3. 创建集群（选择 Shared）
4. 创建数据库用户
5. 在 Network Access 添加 `0.0.0.0/0`
6. 复制连接字符串，格式：
   ```
   mongodb+srv://username:password@cluster.xxxxx.mongodb.net/fengjie_tea
   ```

#### 步骤 2：部署后端到 Railway

1. 访问 [Railway](https://railway.app)
2. 用 GitHub 账号登录
3. 点击 `New Project` → `Deploy from GitHub`
4. 选择此仓库
5. Railway 自动检测 Node.js 项目
6. 添加环境变量：
   ```
   PORT=3000
   MONGODB_URI=mongodb+srv://username:password@cluster.xxxxx.mongodb.net/fengjie_tea
   JWT_SECRET=your-production-secret-key
   NODE_ENV=production
   ```
7. 部署完成后获得域名，如：`https://fengjie-tea.up.railway.app`

#### 步骤 3：部署前端到 Vercel

1. 访问 [Vercel](https://vercel.com)
2. 用 GitHub 账号登录
3. 点击 `Import Project`
4. 选择此仓库
5. 设置：
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
6. 添加环境变量：
   ```
   VITE_API_BASE_URL=https://fengjie-tea.up.railway.app
   ```
7. 部署完成

### 方案二：Render + MongoDB Atlas

#### 后端部署到 Render

1. 访问 [Render](https://render.com)
2. 注册账号
3. 点击 `New` → `Web Service`
4. 连接 GitHub 仓库
5. 配置：
   - **Name**: fengjie-tea-backend
   - **Root Directory**: backend
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Environment**: Node
6. 添加环境变量（同上）
7. 部署

#### 前端部署到 Vercel

同方案一

---

## 🔑 首次部署后

1. 访问前端 URL
2. 注册管理员账号
3. 登录系统
4. 开始使用

---

## 📊 系统功能

### 生产管理
- ✅ 鲜叶收购记录
- ✅ 加工工序跟踪（萎凋、杀青、揉捻、干燥）
- ✅ 质检评分与等级判定
- ✅ 毛茶入库与批次管理

### 销售管理
- ✅ 客户信息管理
- ✅ 订单创建与状态跟踪
- ✅ 库存管理与出入库记录

### 产品追溯
- ✅ 自动生成追溯码
- ✅ 扫码查询完整生产信息
- ✅ 生产、质检、仓储全流程追溯

---

## 🛠️ 技术栈

| 组件 | 技术 | 版本 |
|------|------|------|
| 后端框架 | Express.js | 4.18+ |
| 数据库 | MongoDB | 5.0+ |
| 前端框架 | Vue 3 | 3.3+ |
| 构建工具 | Vite | 4.4+ |
| UI 组件库 | Element Plus | 2.4+ |
| 状态管理 | Pinia | 2.1+ |
| 路由 | Vue Router | 4.2+ |

---

## 📝 API 文档

### 认证
- `POST /api/auth/login` - 登录
- `POST /api/auth/register` - 注册
- `GET /api/auth/me` - 获取当前用户

### 生产管理
- `GET/POST /api/purchase` - 收购管理
- `GET/POST /api/processing` - 加工管理
- `GET/POST /api/quality` - 质检管理
- `GET/POST /api/warehouse` - 入库管理

### 销售管理
- `GET/POST /api/customer` - 客户管理
- `GET/POST /api/order` - 订单管理
- `GET/POST /api/inventory` - 库存管理

### 追溯管理
- `GET /api/trace/:code` - 查询追溯码
- `POST /api/trace/generate` - 生成追溯码

---

## 🐛 常见问题

### MongoDB 连接失败
- 检查连接字符串是否正确
- 确保 IP 地址已添加到 MongoDB Atlas Network Access
- 检查用户名密码是否包含特殊字符（需要 URL 编码）

### 前端无法连接后端
- 检查 `VITE_API_BASE_URL` 环境变量
- 确保后端服务正在运行
- 检查浏览器控制台是否有 CORS 错误

### 部署后无法登录
- 检查 `JWT_SECRET` 是否已设置
- 确保数据库连接正常
- 查看后端日志获取详细错误信息

---

## 📞 支持

如有问题，请检查：
1. 后端日志：`npm run dev` 输出
2. 浏览器控制台：F12 打开开发者工具
3. MongoDB 连接状态

---

## 📄 许可证

MIT License

---

**祝您使用愉快！🍵**
