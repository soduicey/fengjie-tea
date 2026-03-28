# 项目结构说明

## 📁 完整目录树

```
fengjie-tea/
├── backend/                          # 后端 API 服务
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js                # MongoDB 连接配置
│   │   ├── controllers/             # 业务逻辑控制器（预留）
│   │   ├── models/                  # 数据模型
│   │   │   ├── User.js              # 用户模型
│   │   │   ├── Purchase.js          # 收购记录模型
│   │   │   ├── Processing.js        # 加工记录模型
│   │   │   ├── Quality.js           # 质检记录模型
│   │   │   ├── Warehouse.js         # 入库记录模型
│   │   │   ├── Customer.js          # 客户模型
│   │   │   ├── Order.js             # 订单模型
│   │   │   ├── Inventory.js         # 库存模型
│   │   │   └── Trace.js             # 追溯码模型
│   │   ├── routes/                  # API 路由
│   │   │   ├── auth.js              # 认证路由
│   │   │   ├── purchase.js          # 收购路由
│   │   │   ├── processing.js        # 加工路由
│   │   │   ├── quality.js           # 质检路由
│   │   │   ├── warehouse.js         # 入库路由
│   │   │   ├── customer.js          # 客户路由
│   │   │   ├── order.js             # 订单路由
│   │   │   ├── inventory.js         # 库存路由
│   │   │   └── trace.js             # 追溯路由
│   │   ├── middleware/
│   │   │   └── auth.js              # JWT 认证中间件
│   │   └── app.js                   # Express 应用入口
│   ├── package.json                 # 依赖配置
│   ├── .env.example                 # 环境变量示例
│   └── .gitignore
│
├── frontend/                         # 前端管理后台
│   ├── src/
│   │   ├── api/
│   │   │   ├── index.js             # Axios 实例配置
│   │   │   └── services.js          # API 服务封装
│   │   ├── views/                   # 页面组件
│   │   │   ├── Login.vue            # 登录页
│   │   │   ├── Layout.vue           # 主布局
│   │   │   ├── Dashboard.vue        # 仪表板
│   │   │   ├── Purchase.vue         # 收购管理
│   │   │   ├── Processing.vue       # 加工管理
│   │   │   ├── Quality.vue          # 质检管理
│   │   │   ├── Warehouse.vue        # 入库管理
│   │   │   ├── Customer.vue         # 客户管理
│   │   │   ├── Order.vue            # 订单管理
│   │   │   ├── Inventory.vue        # 库存管理
│   │   │   └── Trace.vue            # 追溯查询
│   │   ├── components/              # 可复用组件（预留）
│   │   ├── router/
│   │   │   └── index.js             # 路由配置
│   │   ├── stores/
│   │   │   └── auth.js              # 认证状态管理
│   │   ├── App.vue                  # 根组件
│   │   └── main.js                  # 应用入口
│   ├── index.html                   # HTML 模板
│   ├── vite.config.js               # Vite 配置
│   ├── package.json                 # 依赖配置
│   ├── .env.example                 # 环境变量示例
│   └── .gitignore
│
├── docs/                            # 文档（预留）
├── README.md                        # 项目说明
├── DEPLOYMENT.md                    # 部署指南
├── start-dev.sh                     # 本地开发启动脚本
└── .gitignore
```

## 🔄 数据流向

```
用户界面 (Vue 3)
    ↓
API 服务层 (Axios)
    ↓
Express 路由
    ↓
业务逻辑 (Models)
    ↓
MongoDB 数据库
```

## 📦 核心模型关系

```
User (用户)
├── 管理员账号

Purchase (收购)
├── 供应商信息
├── 茶叶品种
└── 关联 Processing

Processing (加工)
├── 加工工序（萎凋、杀青、揉捻、干燥）
├── 关联 Purchase
└── 关联 Quality

Quality (质检)
├── 评分数据
├── 等级判定
└── 关联 Warehouse

Warehouse (入库)
├── 批次管理
├── 追溯码生成
└── 关联 Inventory

Inventory (库存)
├── 库存数量
├── 出入库记录
└── 关联 Order

Customer (客户)
└── 关联 Order

Order (订单)
├── 订单明细
├── 关联 Customer
└── 关联 Inventory

Trace (追溯)
└── 完整生产链路
```

## 🚀 启动流程

### 后端启动
1. 加载环境变量 (.env)
2. 连接 MongoDB
3. 初始化 Express 应用
4. 注册所有路由
5. 启动服务器 (Port 3000)

### 前端启动
1. 加载环境变量 (.env)
2. 初始化 Vue 应用
3. 配置 Pinia 状态管理
4. 配置 Vue Router 路由
5. 挂载到 #app (Port 5173)

## 🔐 认证流程

```
1. 用户输入用户名/密码
   ↓
2. 前端调用 /api/auth/login
   ↓
3. 后端验证密码 (bcryptjs)
   ↓
4. 生成 JWT Token (7天有效期)
   ↓
5. 前端保存 Token 到 localStorage
   ↓
6. 后续请求在 Authorization header 中携带 Token
   ↓
7. 后端中间件验证 Token
```

## 📊 生产流程

```
鲜叶收购 (Purchase)
   ↓
加工处理 (Processing)
   ├─ 萎凋
   ├─ 杀青
   ├─ 揉捻
   └─ 干燥
   ↓
质检评分 (Quality)
   ├─ 外观评分
   ├─ 汤色评分
   ├─ 香气评分
   ├─ 滋味评分
   └─ 叶底评分
   ↓
质检判定 (合格/不合格)
   ↓
毛茶入库 (Warehouse)
   ├─ 生成追溯码
   └─ 记录仓库位置
   ↓
库存管理 (Inventory)
   ├─ 库存统计
   └─ 出入库记录
   ↓
销售订单 (Order)
   └─ 出库
```

## 🔍 追溯流程

```
扫描追溯码
   ↓
查询 Trace 记录
   ↓
获取关联信息：
   ├─ Warehouse (仓储信息)
   ├─ Quality (质检信息)
   ├─ Processing (加工信息)
   └─ Purchase (原料信息)
   ↓
展示完整生产链路
```

## 📈 扩展建议

### 短期
- [ ] 添加数据导出功能 (Excel/PDF)
- [ ] 实现二维码生成与扫描
- [ ] 添加用户权限管理
- [ ] 实现数据备份功能

### 中期
- [ ] 移动端 App (React Native/Flutter)
- [ ] 微信小程序版本
- [ ] 数据分析与报表
- [ ] 库存预警功能

### 长期
- [ ] 供应链协作平台
- [ ] 区块链追溯集成
- [ ] AI 质检辅助
- [ ] 国际化支持

---

**项目完成日期**: 2024年
**维护者**: 凤杰茶叶
