const express = require('express');
const Purchase = require('../models/Purchase');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// 获取收购记录列表
router.get('/', authMiddleware, async (req, res) => {
  try {
    const { status, supplier, page = 1, limit = 10 } = req.query;
    const query = {};
    
    if (status) query.status = status;
    if (supplier) query.supplier = { $regex: supplier, $options: 'i' };

    const purchases = await Purchase.find(query)
      .skip((page - 1) * limit)
      .limit(parseInt(limit))
      .sort({ date: -1 });

    const total = await Purchase.countDocuments(query);

    res.json({ data: purchases, total, page, limit });
  } catch (error) {
    res.status(500).json({ message: '获取收购记录失败', error: error.message });
  }
});

// 获取单条收购记录
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const purchase = await Purchase.findById(req.params.id);
    if (!purchase) {
      return res.status(404).json({ message: '收购记录不存在' });
    }
    res.json(purchase);
  } catch (error) {
    res.status(500).json({ message: '获取收购记录失败' });
  }
});

// 新增收购记录
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { supplier, phone, teaType, grade, weight, unitPrice, remark } = req.body;

    const purchase = new Purchase({
      supplier,
      phone,
      teaType,
      grade,
      weight,
      unitPrice,
      totalAmount: weight * unitPrice,
      remark
    });

    await purchase.save();
    res.status(201).json({ message: '收购记录创建成功', data: purchase });
  } catch (error) {
    res.status(500).json({ message: '创建收购记录失败', error: error.message });
  }
});

// 更新收购记录
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const { supplier, phone, teaType, grade, weight, unitPrice, status, remark } = req.body;

    const purchase = await Purchase.findByIdAndUpdate(
      req.params.id,
      {
        supplier,
        phone,
        teaType,
        grade,
        weight,
        unitPrice,
        totalAmount: weight * unitPrice,
        status,
        remark
      },
      { new: true }
    );

    if (!purchase) {
      return res.status(404).json({ message: '收购记录不存在' });
    }

    res.json({ message: '收购记录更新成功', data: purchase });
  } catch (error) {
    res.status(500).json({ message: '更新收购记录失败', error: error.message });
  }
});

// 删除收购记录
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const purchase = await Purchase.findByIdAndDelete(req.params.id);
    if (!purchase) {
      return res.status(404).json({ message: '收购记录不存在' });
    }
    res.json({ message: '收购记录删除成功' });
  } catch (error) {
    res.status(500).json({ message: '删除收购记录失败' });
  }
});

module.exports = router;
