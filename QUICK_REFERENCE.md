# 快速参考指南

## 🚀 5分钟快速启动

### 本地开发

```bash
# 1. 后端
cd backend
cp .env.example .env
# 编辑 .env，填入 MongoDB 连接信息
npm install
npm run dev

# 2. 前端（新终端）
cd frontend
cp .env.example .env
npm install
npm run dev

# 3. 访问
# 前端: http://localhost:5173
# 后端: http://localhost:3000
```

### 云端部署

#### Railway + MongoDB Atlas

```bash
# 1. MongoDB Atlas
# - 创建账号 → 创建集群 → 创建用户 → 获取连接字符串

# 2. Railway
# - GitHub 登录 → New Project → Deploy from GitHub
# - 选择仓库 → 添加环境变量 → 部署

# 3. Vercel
# - GitHub 登录 → Import Project
# - Root Directory: frontend
# - 添加环境变量 → 部署
```

---

## 📱 主要功能模块

### 生产管理
| 功能 | 路径 | 说明 |
|------|------|------|
| 鲜叶收购 | `/purchase` | 记录茶农收购信息 |
| 加工记录 | `/processing` | 跟踪加工工序 |
| 质检管理 | `/quality` | 评分与等级判定 |
| 毛茶入库 | `/warehouse` | 入库与追溯码生成 |

### 销售管理
| 功能 | 路径 | 说明 |
|------|------|------|
| 客户管理 | `/customer` | 客户信息维护 |
| 订单管理 | `/order` | 订单创建与跟踪 |
| 库存管理 | `/inventory` | 库存统计与出入库 |

### 追溯管理
| 功能 | 路径 | 说明 |
|------|------|------|
| 产品追溯 | `/trace` | 扫码查询生产信息 |

---

## 🔌 API 速查表

### 认证
```javascript
// 登录
POST /api/auth/login
{ username, password }

// 注册
POST /api/auth/register
{ username, password, name }

// 获取当前用户
GET /api/auth/me
```

### 收购管理
```javascript
// 列表
GET /api/purchase?supplier=&status=&page=1&limit=10

// 详情
GET /api/purchase/:id

// 新增
POST /api/purchase
{ supplier, phone, teaType, grade, weight, unitPrice, remark }

// 更新
PUT /api/purchase/:id

// 删除
DELETE /api/purchase/:id
```

### 加工管理
```javascript
// 列表
GET /api/processing?status=&teaType=&page=1&limit=10

// 新增
POST /api/processing
{ teaType, inputWeight, purchaseIds, operator }

// 更新工序
PUT /api/processing/:id/step
{ step: 'withering'|'fixing'|'rolling'|'drying', data: {...} }

// 完成加工
PUT /api/processing/:id/complete
{ outputWeight }
```

### 质检管理
```javascript
// 列表
GET /api/quality?status=&grade=&page=1&limit=10

// 新增
POST /api/quality
{ processingId, batchNo, teaType, sampleWeight, appearanceScore, ... }

// 判定
PUT /api/quality/:id/judge
{ grade, qualifiedWeight, status }
```

### 仓库管理
```javascript
// 列表
GET /api/warehouse?status=&batchNo=&page=1&limit=10

// 新增入库
POST /api/warehouse
{ qualityId, batchNo, teaType, grade, weight, location, unitPrice }
```

### 客户管理
```javascript
// 列表
GET /api/customer?level=&name=&page=1&limit=10

// 新增
POST /api/customer
{ name, phone, address, level, remark }

// 更新
PUT /api/customer/:id

// 删除
DELETE /api/customer/:id
```

### 订单管理
```javascript
// 列表
GET /api/order?status=&customerName=&page=1&limit=10

// 新增
POST /api/order
{ customerId, customerName, items, shippingAddress, remark }

// 确认
PUT /api/order/:id/confirm

// 发货
PUT /api/order/:id/ship

// 更新状态
PUT /api/order/:id/status
{ status: 'pending'|'confirmed'|'shipped'|'completed'|'cancelled' }
```

### 库存管理
```javascript
// 列表
GET /api/inventory?batchNo=&teaType=&page=1&limit=10

// 统计
GET /api/inventory/stats/summary

// 出库
POST /api/inventory/:id/out
{ quantity, orderId, remark }
```

### 追溯管理
```javascript
// 查询追溯码
GET /api/trace/:code

// 列表
GET /api/trace?batchNo=&teaType=&page=1&limit=10

// 生成追溯码
POST /api/trace/generate
{ warehouseId, batchNo, teaType, grade }
```

---

## 🗄️ 数据库集合

### users
```javascript
{
  _id: ObjectId,
  username: String,
  password: String (hashed),
  name: String,
  role: String, // 'admin' | 'manager'
  createdAt: Date
}
```

### purchases
```javascript
{
  _id: ObjectId,
  date: Date,
  supplier: String,
  phone: String,
  teaType: String,
  grade: String,
  weight: Number,
  unitPrice: Number,
  totalAmount: Number,
  status: String, // 'pending' | 'processing' | 'completed'
  processingBatch: ObjectId,
  remark: String,
  createdAt: Date
}
```

### processing
```javascript
{
  _id: ObjectId,
  batchNo: String (unique),
  date: Date,
  teaType: String,
  inputWeight: Number,
  outputWeight: Number,
  withering: { duration, status, remark },
  fixing: { temperature, duration, status, operator, remark },
  rolling: { duration, pressure, status, operator, remark },
  drying: { temperature, duration, status, operator, remark },
  operator: String,
  status: String, // 'processing' | 'completed'
  purchaseIds: [ObjectId],
  createdAt: Date
}
```

### quality
```javascript
{
  _id: ObjectId,
  date: Date,
  processingId: ObjectId,
  batchNo: String,
  teaType: String,
  sampleWeight: Number,
  qualifiedWeight: Number,
  appearanceScore: Number,
  liquidScore: Number,
  aromaScore: Number,
  tasteScore: Number,
  leafScore: Number,
  totalScore: Number,
  grade: String,
  inspector: String,
  status: String, // 'pending' | 'passed' | 'failed'
  remark: String,
  createdAt: Date
}
```

### warehouse
```javascript
{
  _id: ObjectId,
  date: Date,
  qualityId: ObjectId,
  batchNo: String,
  teaType: String,
  grade: String,
  weight: Number,
  location: String,
  traceCode: String,
  unitPrice: Number,
  status: String, // 'in_stock' | 'reserved' | 'sold_out'
  remark: String,
  createdAt: Date
}
```

### customers
```javascript
{
  _id: ObjectId,
  name: String,
  phone: String,
  address: String,
  level: String, // 'vip' | 'regular' | 'potential'
  totalConsumption: Number,
  remark: String,
  createdAt: Date
}
```

### orders
```javascript
{
  _id: ObjectId,
  orderNo: String (unique),
  date: Date,
  customerId: ObjectId,
  customerName: String,
  items: [{
    warehouseId: ObjectId,
    teaType: String,
    batchNo: String,
    traceCode: String,
    quantity: Number,
    unitPrice: Number,
    subtotal: Number
  }],
  totalAmount: Number,
  paidAmount: Number,
  status: String, // 'pending' | 'confirmed' | 'shipped' | 'completed' | 'cancelled'
  shippingAddress: String,
  remark: String,
  createdAt: Date
}
```

### inventory
```javascript
{
  _id: ObjectId,
  warehouseId: ObjectId,
  batchNo: String,
  teaType: String,
  grade: String,
  currentStock: Number,
  unitPrice: Number,
  traceCode: String,
  records: [{
    type: String, // 'in' | 'out'
    quantity: Number,
    orderId: ObjectId,
    remark: String,
    date: Date
  }],
  updatedAt: Date
}
```

### traces
```javascript
{
  _id: ObjectId,
  code: String (unique),
  warehouseId: ObjectId,
  teaType: String,
  grade: String,
  batchNo: String,
  production: {
    processingBatch: String,
    processingDate: Date,
    operator: String
  },
  rawMaterial: {
    purchaseIds: [ObjectId],
    supplier: String,
    teaType: String
  },
  quality: {
    inspectionDate: Date,
    totalScore: Number,
    grade: String
  },
  createdAt: Date
}
```

---

## 🔧 环境变量

### 后端 (.env)
```
PORT=3000
MONGODB_URI=mongodb+srv://user:pass@cluster.xxxxx.mongodb.net/fengjie_tea
JWT_SECRET=your-secret-key-here
NODE_ENV=development
```

### 前端 (.env)
```
VITE_API_BASE_URL=http://localhost:3000
```

---

## 📊 常用查询

### 获取今日收购总量
```javascript
const today = new Date().toDateString()
const purchases = await Purchase.find({
  date: { $gte: new Date(today) }
})
const total = purchases.reduce((sum, p) => sum + p.weight, 0)
```

### 获取库存统计
```javascript
const stats = await Inventory.aggregate([
  {
    $group: {
      _id: null,
      totalStock: { $sum: '$currentStock' },
      totalValue: { $sum: { $multiply: ['$currentStock', '$unitPrice'] } }
    }
  }
])
```

### 获取客户消费排行
```javascript
const topCustomers = await Customer.find()
  .sort({ totalConsumption: -1 })
  .limit(10)
```

---

## 🐛 调试技巧

### 后端调试
```bash
# 查看日志
npm run dev

# 使用 MongoDB Compass 查看数据库
# https://www.mongodb.com/products/compass
```

### 前端调试
```bash
# 浏览器开发者工具
F12 或 Cmd+Option+I

# 查看网络请求
Network 标签

# 查看控制台错误
Console 标签

# 查看 localStorage
Application → Local Storage
```

---

## 📞 常见问题速查

| 问题 | 解决方案 |
|------|--------|
| MongoDB 连接失败 | 检查连接字符串、IP 白名单、用户名密码 |
| 前端无法连接后端 | 检查 VITE_API_BASE_URL、后端是否运行 |
| 登录失败 | 检查用户是否存在、密码是否正确 |
| 追溯码查询不到 | 确保已生成追溯码、检查追溯码是否正确 |
| 库存不足 | 检查库存数量、是否有其他订单占用 |

---

**更新时间**: 2024年
**版本**: 1.0.0
