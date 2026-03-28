# 凤杰茶叶生产销售管理系统

一个完整的茶叶生产销售管理系统，支持采购、加工、质检、仓储、销售和追溯等功能。

## 📋 目录

- [系统架构](#系统架构)
- [功能模块](#功能模块)
- [本地开发](#本地开发)
- [云端部署](#云端部署)
  - [准备工作](#准备工作)
  - [后端部署（Render）](#后端部署render)
  - [前端部署（Vercel）](#前端部署vercel)
  - [配置更新](#配置更新)
- [常见问题](#常见问题)

## 🏗️ 系统架构

```
┌─────────────────┐      ┌─────────────────┐      ┌─────────────────┐
│   Vue 3 前端     │──────│   Express API    │──────│  MongoDB Atlas  │
│   (Vercel)      │      │   (Render)       │      │   (云数据库)     │
└─────────────────┘      └─────────────────┘      └─────────────────┘
```

**技术栈：**
- **前端**：Vue 3 + Vite + Element Plus + Pinia
- **后端**：Node.js + Express + Mongoose
- **数据库**：MongoDB Atlas（云数据库）
- **部署**：
  - 前端 → Vercel
  - 后端 → Render.com
  - 数据库 → MongoDB Atlas

## 🎯 功能模块

| 模块 | 功能描述 |
|------|---------|
| 🛒 **采购管理** | 茶叶原料采购、供应商管理 |
| ⚙️ **加工管理** | 生产加工流程跟踪 |
| ✅ **质检管理** | 质量检验记录 |
| 📦 **仓储管理** | 仓库、库存管理 |
| 👥 **客户管理** | 客户信息管理 |
| 🛍️ **订单管理** | 销售订单处理 |
| 📊 **库存管理** | 实时库存监控 |
| 🔍 **追溯系统** | 产品溯源二维码 |

## 💻 本地开发

### 1. 克隆项目

```bash
git clone <your-repo-url>
cd fengjie-tea
```

### 2. 安装依赖

```bash
# 后端
cd backend
npm install

# 前端
cd ../frontend
npm install
```

### 3. 配置环境变量

```bash
# 后端配置
cd backend
cp .env.example .env
# 编辑 .env，设置 MONGODB_URI（本地 MongoDB 或 Atlas）
```

```bash
# 前端配置
cd ../frontend
cp .env.example .env
# 本地开发时 API 地址默认为 http://localhost:3000/api
```

### 4. 启动服务

```bash
# 启动后端（在 backend 目录）
npm run dev  # 开发模式（带热重载）
# 或
npm start    # 生产模式

# 启动前端（在 frontend 目录，新终端窗口）
npm run dev
```

访问 http://localhost:5173 使用系统。

## ☁️ 云端部署

### 准备工作

在开始部署前，请确保：

1. ✅ 有 **GitHub 账号**（用于代码托管）
2. ✅ 有 **MongoDB Atlas 账号**（免费）
3. ✅ 有 **Render 账号**（免费套餐）
4. ✅ 有 **Vercel 账号**（免费）

---

### 第一步：创建 MongoDB Atlas 数据库

1. 访问 https://www.mongodb.com/cloud/atlas/register 注册/登录
2. 创建新项目（Project），命名为 "fengjie-tea"
3. 点击 **Build a Database**
4. 选择 **M0 FREE** 免费套餐
5. 选择云服务商和区域（推荐 AWS Singapore，国内访问较快）
6. 设置数据库用户名和密码（**请记住！**）
7. 网络设置：选择 **Allow access from anywhere** (0.0.0.0/0)
8. 点击 Create Cluster，等待集群创建完成（约 3-5 分钟）
9. 点击 **Connect** → **Connect your application**
10. 复制连接字符串，格式如下：
    ```
    mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/fengjie-tea?retryWrites=true&w=majority
    ```
    **注意**：将 `<username>` 和 `<password>` 替换为你设置的用户名和密码

---

### 第二步：推送代码到 GitHub

1. 创建 GitHub 仓库：
   - 登录 GitHub
   - 点击 New repository
   - 仓库名：`fengjie-tea`
   - 设为 **Private** 或 Public
   - 不要勾选 "Add a README file"（我们已经有了）

2. 推送代码：
   ```bash
   cd /Users/wuxiaofeng/.qclaw/workspace/fengjie-tea
   
   # 初始化 Git（如果还没有）
   git init
   
   # 添加所有文件
   git add .
   
   # 提交
   git commit -m "初始提交：凤杰茶叶管理系统"
   
   # 添加远程仓库
   git remote add origin https://github.com/YOUR_USERNAME/fengjie-tea.git
   
   # 推送到 GitHub
   git branch -M main
   git push -u origin main
   ```

---

### 第三步：部署后端到 Render

1. 访问 https://dashboard.render.com/ 注册/登录
2. 点击 **New** → **Web Service**
3. 连接 GitHub 仓库：
   - 点击 **Connect account**
   - 授权 Render 访问你的 GitHub
   - 选择 `fengjie-tea` 仓库
4. 配置服务：
   - **Name**: `fengjie-tea-api`
   - **Region**: Singapore
   - **Branch**: main
   - **Root Directory**: `backend`  ⚠️ 重要！
   - **Runtime**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Free

5. 设置环境变量（Advanced → Add Environment Variable）：
   | Key | Value |
   |-----|-------|
   | `MONGODB_URI` | 你的 MongoDB Atlas 连接字符串 |
   | `JWT_SECRET` | 任意复杂字符串（如：`fengjie-tea-jwt-secret-2024`） |
   | `NODE_ENV` | `production` |

6. 点击 **Create Web Service**
7. 等待部署完成（约 3-5 分钟）
8. 部署成功后，你会获得一个 URL，如：
   ```
   https://fengjie-tea-api.onrender.com
   ```

9. **验证部署**：访问 `https://fengjie-tea-api.onrender.com/api/health`
   应该看到：`{"status":"ok","message":"凤杰茶叶管理系统 API 运行中"}`

---

### 第四步：部署前端到 Vercel

1. 访问 https://vercel.com/ 注册/登录（可用 GitHub 登录）
2. 点击 **Add New** → **Project**
3. 选择 `fengjie-tea` 仓库
4. 配置项目：
   - **Framework Preset**: Vite
   - **Root Directory**: `frontend` ⚠️ 点击 Edit 设置！
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

5. 设置环境变量（Environment Variables）：
   | Name | Value |
   |------|-------|
   | `VITE_API_BASE_URL` | `https://你的后端地址.onrender.com/api` |

6. 点击 **Deploy**
7. 等待部署完成（约 1-2 分钟）
8. 部署成功后，你会获得一个 URL，如：
   ```
   https://fengjie-tea.vercel.app
   ```

---

### 第五步：验证完整系统

1. 访问前端地址：`https://你的前端地址.vercel.app`
2. 应该能看到登录页面
3. 登录后可以正常使用各功能模块

**🎉 恭喜！系统已成功部署到云端！**

---

## 🔄 配置更新

### 更新后端代码

```bash
cd /Users/wuxiaofeng/.qclaw/workspace/fengjie-tea/backend
# 修改代码...
git add .
git commit -m "更新后端功能"
git push
```
Render 会自动检测并重新部署。

### 更新前端代码

```bash
cd /Users/wuxiaofeng/.qclaw/workspace/fengjie-tea/frontend
# 修改代码...
git add .
git commit -m "更新前端功能"
git push
```
Vercel 会自动检测并重新部署。

### 更新环境变量

**Render:**
1. 进入你的 Web Service
2. 点击 Environment
3. 修改变量值
4. 点击 Save Changes
5. 服务会自动重启

**Vercel:**
1. 进入你的 Project
2. Settings → Environment Variables
3. 修改变量
4. 需要重新部署：Deployments → 最新部署 → Redeploy

---

## ❓ 常见问题

### 1. 后端启动失败：MongoDB 连接错误

**原因**：MongoDB Atlas 连接字符串配置错误或 IP 白名单未设置

**解决方案**：
- 检查 `MONGODB_URI` 格式是否正确
- 在 MongoDB Atlas 中添加 `0.0.0.0/0` 到 IP 白名单
- 检查数据库用户名密码是否正确

### 2. 前端无法调用后端 API

**原因**：跨域问题或 API 地址配置错误

**解决方案**：
- 检查前端的 `VITE_API_BASE_URL` 是否正确
- 确保后端 URL 是 `https://` 开头
- 后端已配置 CORS，允许跨域访问

### 3. Render 免费套餐冷启动慢

**现象**：第一次访问需要等待 10-30 秒

**原因**：免费套餐在不使用时会休眠

**解决方案**：
- 升级到付费套餐（Starter $7/月，无冷启动）
- 或接受免费套餐的限制

### 4. 如何添加初始管理员账号

部署后，第一次使用需要创建管理员账号。可以通过 MongoDB Atlas 的数据浏览器直接插入用户数据，或添加一个注册接口。

### 5. 数据库迁移

如果需要从本地 MongoDB 迁移数据到 Atlas：
```bash
# 导出本地数据
mongodump --db fengjie-tea --out ./backup

# 导入到 Atlas
mongorestore --uri "你的Atlas连接字符串" ./backup/fengjie-tea
```

---

## 📞 技术支持

如遇问题，请检查：
1. Render 部署日志（Web Service → Logs）
2. Vercel 部署日志（Deployments → 点击部署 → Build Logs）
3. MongoDB Atlas 日志（Deployment → Metrics）

---

**祝您使用愉快！🍵**
