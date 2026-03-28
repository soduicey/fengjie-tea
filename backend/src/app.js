require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

// 路由
const authRoutes = require('./routes/auth');
const purchaseRoutes = require('./routes/purchase');
const processingRoutes = require('./routes/processing');
const qualityRoutes = require('./routes/quality');
const warehouseRoutes = require('./routes/warehouse');
const customerRoutes = require('./routes/customer');
const orderRoutes = require('./routes/order');
const inventoryRoutes = require('./routes/inventory');
const traceRoutes = require('./routes/trace');

const app = express();

// 连接数据库
connectDB();

// 中间件
app.use(cors());
app.use(express.json());

// 路由
app.use('/api/auth', authRoutes);
app.use('/api/purchase', purchaseRoutes);
app.use('/api/processing', processingRoutes);
app.use('/api/quality', qualityRoutes);
app.use('/api/warehouse', warehouseRoutes);
app.use('/api/customer', customerRoutes);
app.use('/api/order', orderRoutes);
app.use('/api/inventory', inventoryRoutes);
app.use('/api/trace', traceRoutes);

// 健康检查
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: '凤杰茶叶管理系统 API 运行中' });
});

// 错误处理
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: '服务器错误' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🍵 凤杰茶叶 API 服务运行在端口 ${PORT}`);
});
