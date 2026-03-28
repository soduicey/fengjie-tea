const express = require('express');
const Customer = require('../models/Customer');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// 获取客户列表
router.get('/', authMiddleware, async (req, res) => {
  try {
    const { level, name, page = 1, limit = 10 } = req.query;
    const query = {};
    
    if (level) query.level = level;
    if (name) query.name = { $regex: name, $options: 'i' };

    const customers = await Customer.find(query)
      .skip((page - 1) * limit)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    const total = await Customer.countDocuments(query);

    res.json({ data: customers, total, page, limit });
  } catch (error) {
    res.status(500).json({ message: '获取客户列表失败', error: error.message });
  }
});

// 获取单个客户
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);
    if (!customer) {
      return res.status(404).json({ message: '客户不存在' });
    }
    res.json(customer);
  } catch (error) {
    res.status(500).json({ message: '获取客户信息失败' });
  }
});

// 新增客户
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { name, phone, address, level, remark } = req.body;

    const customer = new Customer({
      name,
      phone,
      address,
      level,
      remark
    });

    await customer.save();
    res.status(201).json({ message: '客户创建成功', data: customer });
  } catch (error) {
    res.status(500).json({ message: '创建客户失败', error: error.message });
  }
});

// 更新客户
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const { name, phone, address, level, remark } = req.body;

    const customer = await Customer.findByIdAndUpdate(
      req.params.id,
      { name, phone, address, level, remark },
      { new: true }
    );

    if (!customer) {
      return res.status(404).json({ message: '客户不存在' });
    }

    res.json({ message: '客户更新成功', data: customer });
  } catch (error) {
    res.status(500).json({ message: '更新客户失败', error: error.message });
  }
});

// 删除客户
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const customer = await Customer.findByIdAndDelete(req.params.id);
    if (!customer) {
      return res.status(404).json({ message: '客户不存在' });
    }
    res.json({ message: '客户删除成功' });
  } catch (error) {
    res.status(500).json({ message: '删除客户失败' });
  }
});

module.exports = router;
