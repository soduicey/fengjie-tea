# 🚀 凤杰茶叶系统部署快速指南

## 部署步骤总览

```
1. MongoDB Atlas (数据库) → 2. GitHub (代码托管) → 3. Render (后端) → 4. Vercel (前端)
```

---

## 一、MongoDB Atlas 数据库（5分钟）

1. 访问 https://www.mongodb.com/cloud/atlas/register
2. 创建项目 → Build Database → 选择 **M0 FREE**
3. 区域选 **AWS Singapore**
4. 创建数据库用户（记住用户名密码）
5. 网络访问：**Allow access from anywhere**
6. 获取连接字符串：Connect → Connect your application
   ```
   mongodb+srv://用户名:密码@cluster0.xxxxx.mongodb.net/fengjie-tea?retryWrites=true&w=majority
   ```

---

## 二、GitHub 代码推送（2分钟）

```bash
cd /Users/wuxiaofeng/.qclaw/workspace/fengjie-tea

# 初始化
git init
git add .
git commit -m "初始化凤杰茶叶管理系统"

# 推送（替换为你的仓库地址）
git remote add origin https://github.com/YOUR_USERNAME/fengjie-tea.git
git branch -M main
git push -u origin main
```

---

## 三、Render 后端部署（5分钟）

1. 访问 https://dashboard.render.com/
2. New → Web Service
3. 连接 GitHub，选择 `fengjie-tea` 仓库
4. **关键配置：**
   - **Root Directory**: `backend` ⚠️
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. **环境变量：**
   | 变量名 | 值 |
   |--------|---|
   | `MONGODB_URI` | MongoDB Atlas 连接字符串 |
   | `JWT_SECRET` | `fengjie-tea-2024-secret` |
   | `NODE_ENV` | `production` |
6. Create Web Service

**部署后获得地址：** `https://fengjie-tea-api.onrender.com`

**测试：** 访问 `https://fengjie-tea-api.onrender.com/api/health`

---

## 四、Vercel 前端部署（3分钟）

1. 访问 https://vercel.com/
2. Add New → Project
3. 选择 `fengjie-tea` 仓库
4. **关键配置：**
   - **Root Directory**: `frontend` ⚠️ (点击 Edit 设置)
   - **Framework**: Vite
5. **环境变量：**
   | 变量名 | 值 |
   |--------|---|
   | `VITE_API_BASE_URL` | `https://fengjie-tea-api.onrender.com/api` |
6. Deploy

**部署后获得地址：** `https://fengjie-tea.vercel.app`

---

## ✅ 完成！

访问前端地址即可使用系统！

---

## 故障排除

| 问题 | 解决方案 |
|------|---------|
| 后端启动失败 | 检查 `MONGODB_URI` 是否正确，IP 白名单是否设置 |
| 前端调用 API 失败 | 检查 `VITE_API_BASE_URL` 是否正确（https://开头） |
| Render 冷启动慢 | 免费套餐会休眠，第一次访问需等待 10-30 秒 |

详细说明请查看 [README.md](./README.md)
