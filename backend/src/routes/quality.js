const express = require('express');
const Quality = require('../models/Quality');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// 获取质检记录列表
router.get('/', authMiddleware, async (req, res) => {
  try {
    const { status, grade, page = 1, limit = 10 } = req.query;
    const query = {};
    
    if (status) query.status = status;
    if (grade) query.grade = grade;

    const records = await Quality.find(query)
      .skip((page - 1) * limit)
      .limit(parseInt(limit))
      .sort({ date: -1 });

    const total = await Quality.countDocuments(query);

    res.json({ data: records, total, page, limit });
  } catch (error) {
    res.status(500).json({ message: '获取质检记录失败', error: error.message });
  }
});

// 获取单条质检记录
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const record = await Quality.findById(req.params.id).populate('processingId');
    if (!record) {
      return res.status(404).json({ message: '质检记录不存在' });
    }
    res.json(record);
  } catch (error) {
    res.status(500).json({ message: '获取质检记录失败' });
  }
});

// 新增质检记录
router.post('/', authMiddleware, async (req, res) => {
  try {
    const {
      processingId,
      batchNo,
      teaType,
      sampleWeight,
      appearanceScore,
      liquidScore,
      aromaScore,
      tasteScore,
      leafScore,
      inspector,
      remark
    } = req.body;

    const quality = new Quality({
      processingId,
      batchNo,
      teaType,
      sampleWeight,
      appearanceScore,
      liquidScore,
      aromaScore,
      tasteScore,
      leafScore,
      inspector,
      remark
    });

    await quality.save();
    res.status(201).json({ message: '质检记录创建成功', data: quality });
  } catch (error) {
    res.status(500).json({ message: '创建质检记录失败', error: error.message });
  }
});

// 判定质检结果
router.put('/:id/judge', authMiddleware, async (req, res) => {
  try {
    const { grade, qualifiedWeight, status } = req.body;

    const quality = await Quality.findByIdAndUpdate(
      req.params.id,
      { grade, qualifiedWeight, status },
      { new: true }
    );

    if (!quality) {
      return res.status(404).json({ message: '质检记录不存在' });
    }

    res.json({ message: '质检判定完成', data: quality });
  } catch (error) {
    res.status(500).json({ message: '质检判定失败', error: error.message });
  }
});

module.exports = router;
