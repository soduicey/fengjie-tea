const express = require('express');
const Warehouse = require('../models/Warehouse');
const Trace = require('../models/Trace');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// 生成追溯码
const generateTraceCode = () => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const random = Math.random().toString(36).substring(2, 10).toUpperCase();
  return `FJ${year}${month}${day}${random}`;
};

// 获取入库记录列表
router.get('/', authMiddleware, async (req, res) => {
  try {
    const { status, batchNo, page = 1, limit = 10 } = req.query;
    const query = {};
    
    if (status) query.status = status;
    if (batchNo) query.batchNo = { $regex: batchNo, $options: 'i' };

    const records = await Warehouse.find(query)
      .skip((page - 1) * limit)
      .limit(parseInt(limit))
      .sort({ date: -1 });

    const total = await Warehouse.countDocuments(query);

    res.json({ data: records, total, page, limit });
  } catch (error) {
    res.status(500).json({ message: '获取入库记录失败', error: error.message });
  }
});

// 获取单条入库记录
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const record = await Warehouse.findById(req.params.id).populate('qualityId');
    if (!record) {
      return res.status(404).json({ message: '入库记录不存在' });
    }
    res.json(record);
  } catch (error) {
    res.status(500).json({ message: '获取入库记录失败' });
  }
});

// 新增入库记录（质检合格后）
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { qualityId, batchNo, teaType, grade, weight, location, unitPrice, remark } = req.body;

    // 生成追溯码
    const traceCode = generateTraceCode();

    const warehouse = new Warehouse({
      qualityId,
      batchNo,
      teaType,
      grade,
      weight,
      location,
      traceCode,
      unitPrice,
      remark
    });

    await warehouse.save();

    // 同时创建追溯记录
    const trace = new Trace({
      code: traceCode,
      warehouseId: warehouse._id,
      teaType,
      grade,
      batchNo,
      production: {
        processingBatch: batchNo
      },
      quality: {
        grade
      }
    });

    await trace.save();

    res.status(201).json({ 
      message: '入库记录创建成功',
      data: warehouse,
      traceCode
    });
  } catch (error) {
    res.status(500).json({ message: '创建入库记录失败', error: error.message });
  }
});

// 更新入库记录
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const { location, unitPrice, status, remark } = req.body;

    const warehouse = await Warehouse.findByIdAndUpdate(
      req.params.id,
      { location, unitPrice, status, remark },
      { new: true }
    );

    if (!warehouse) {
      return res.status(404).json({ message: '入库记录不存在' });
    }

    res.json({ message: '入库记录更新成功', data: warehouse });
  } catch (error) {
    res.status(500).json({ message: '更新入库记录失败', error: error.message });
  }
});

module.exports = router;
