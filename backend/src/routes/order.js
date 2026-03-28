const express = require('express');
const Order = require('../models/Order');
const Inventory = require('../models/Inventory');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// 生成订单号
const generateOrderNo = () => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `ORD-${year}${month}${day}-${random}`;
};

// 获取订单列表
router.get('/', authMiddleware, async (req, res) => {
  try {
    const { status, customerName, page = 1, limit = 10 } = req.query;
    const query = {};
    
    if (status) query.status = status;
    if (customerName) query.customerName = { $regex: customerName, $options: 'i' };

    const orders = await Order.find(query)
      .skip((page - 1) * limit)
      .limit(parseInt(limit))
      .sort({ date: -1 });

    const total = await Order.countDocuments(query);

    res.json({ data: orders, total, page, limit });
  } catch (error) {
    res.status(500).json({ message: '获取订单列表失败', error: error.message });
  }
});

// 获取单个订单
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('customerId');
    if (!order) {
      return res.status(404).json({ message: '订单不存在' });
    }
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: '获取订单失败' });
  }
});

// 创建订单
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { customerId, customerName, items, shippingAddress, remark } = req.body;

    // 计算总金额
    const totalAmount = items.reduce((sum, item) => sum + item.subtotal, 0);

    const order = new Order({
      orderNo: generateOrderNo(),
      customerId,
      customerName,
      items,
      totalAmount,
      shippingAddress,
      remark
    });

    await order.save();
    res.status(201).json({ message: '订单创建成功', data: order });
  } catch (error) {
    res.status(500).json({ message: '创建订单失败', error: error.message });
  }
});

// 更新订单状态
router.put('/:id/status', authMiddleware, async (req, res) => {
  try {
    const { status } = req.body;

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ message: '订单不存在' });
    }

    res.json({ message: '订单状态已更新', data: order });
  } catch (error) {
    res.status(500).json({ message: '更新订单失败', error: error.message });
  }
});

// 确认订单
router.put('/:id/confirm', authMiddleware, async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: 'confirmed' },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ message: '订单不存在' });
    }

    res.json({ message: '订单已确认', data: order });
  } catch (error) {
    res.status(500).json({ message: '确认订单失败', error: error.message });
  }
});

// 发货
router.put('/:id/ship', authMiddleware, async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: 'shipped' },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ message: '订单不存在' });
    }

    res.json({ message: '订单已发货', data: order });
  } catch (error) {
    res.status(500).json({ message: '发货失败', error: error.message });
  }
});

module.exports = router;
