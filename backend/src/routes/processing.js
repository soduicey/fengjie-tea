const express = require('express');
const Processing = require('../models/Processing');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// 生成批次号
const generateBatchNo = () => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `BATCH-${year}${month}${day}-${random}`;
};

// 获取加工记录列表
router.get('/', authMiddleware, async (req, res) => {
  try {
    const { status, teaType, page = 1, limit = 10 } = req.query;
    const query = {};
    
    if (status) query.status = status;
    if (teaType) query.teaType = { $regex: teaType, $options: 'i' };

    const records = await Processing.find(query)
      .skip((page - 1) * limit)
      .limit(parseInt(limit))
      .sort({ date: -1 });

    const total = await Processing.countDocuments(query);

    res.json({ data: records, total, page, limit });
  } catch (error) {
    res.status(500).json({ message: '获取加工记录失败', error: error.message });
  }
});

// 获取单条加工记录
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const record = await Processing.findById(req.params.id).populate('purchaseIds');
    if (!record) {
      return res.status(404).json({ message: '加工记录不存在' });
    }
    res.json(record);
  } catch (error) {
    res.status(500).json({ message: '获取加工记录失败' });
  }
});

// 新增加工记录
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { teaType, inputWeight, purchaseIds, operator } = req.body;

    const processing = new Processing({
      batchNo: generateBatchNo(),
      teaType,
      inputWeight,
      purchaseIds,
      operator
    });

    await processing.save();
    res.status(201).json({ message: '加工记录创建成功', data: processing });
  } catch (error) {
    res.status(500).json({ message: '创建加工记录失败', error: error.message });
  }
});

// 更新加工工序
router.put('/:id/step', authMiddleware, async (req, res) => {
  try {
    const { step, data } = req.body; // step: withering, fixing, rolling, drying
    
    const processing = await Processing.findById(req.params.id);
    if (!processing) {
      return res.status(404).json({ message: '加工记录不存在' });
    }

    processing[step] = { ...processing[step], ...data, status: 'done' };
    await processing.save();

    res.json({ message: `${step} 工序已完成`, data: processing });
  } catch (error) {
    res.status(500).json({ message: '更新加工工序失败', error: error.message });
  }
});

// 完成加工
router.put('/:id/complete', authMiddleware, async (req, res) => {
  try {
    const { outputWeight } = req.body;

    const processing = await Processing.findByIdAndUpdate(
      req.params.id,
      { outputWeight, status: 'completed' },
      { new: true }
    );

    if (!processing) {
      return res.status(404).json({ message: '加工记录不存在' });
    }

    res.json({ message: '加工已完成', data: processing });
  } catch (error) {
    res.status(500).json({ message: '完成加工失败', error: error.message });
  }
});

module.exports = router;
