const express = require('express');
const Trace = require('../models/Trace');
const Warehouse = require('../models/Warehouse');
const Processing = require('../models/Processing');
const Quality = require('../models/Quality');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// 查询追溯码
router.get('/:code', async (req, res) => {
  try {
    const trace = await Trace.findOne({ code: req.params.code })
      .populate('warehouseId')
      .populate('rawMaterial.purchaseIds')
      .populate('production.processingBatch');

    if (!trace) {
      return res.status(404).json({ message: '追溯码不存在' });
    }

    // 获取完整的生产信息
    const warehouse = await Warehouse.findById(trace.warehouseId).populate('qualityId');
    const quality = warehouse?.qualityId;
    const processing = await Processing.findOne({ batchNo: warehouse?.batchNo });

    res.json({
      code: trace.code,
      teaType: trace.teaType,
      grade: trace.grade,
      batchNo: trace.batchNo,
      warehouse: {
        location: warehouse?.location,
        date: warehouse?.date,
        weight: warehouse?.weight
      },
      production: {
        batchNo: processing?.batchNo,
        date: processing?.date,
        operator: processing?.operator,
        steps: {
          withering: processing?.withering,
          fixing: processing?.fixing,
          rolling: processing?.rolling,
          drying: processing?.drying
        }
      },
      quality: {
        date: quality?.date,
        inspector: quality?.inspector,
        scores: {
          appearance: quality?.appearanceScore,
          liquid: quality?.liquidScore,
          aroma: quality?.aromaScore,
          taste: quality?.tasteScore,
          leaf: quality?.leafScore,
          total: quality?.totalScore
        },
        grade: quality?.grade
      }
    });
  } catch (error) {
    res.status(500).json({ message: '查询追溯信息失败', error: error.message });
  }
});

// 生成追溯码（内部接口）
router.post('/generate', authMiddleware, async (req, res) => {
  try {
    const { warehouseId, batchNo, teaType, grade } = req.body;

    // 生成追溯码
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const random = Math.random().toString(36).substring(2, 10).toUpperCase();
    const code = `FJ${year}${month}${day}${random}`;

    const trace = new Trace({
      code,
      warehouseId,
      teaType,
      grade,
      batchNo
    });

    await trace.save();

    // 更新仓库记录的追溯码
    await Warehouse.findByIdAndUpdate(warehouseId, { traceCode: code });

    res.status(201).json({ message: '追溯码生成成功', code });
  } catch (error) {
    res.status(500).json({ message: '生成追溯码失败', error: error.message });
  }
});

// 获取追溯码列表
router.get('/', authMiddleware, async (req, res) => {
  try {
    const { batchNo, teaType, page = 1, limit = 10 } = req.query;
    const query = {};
    
    if (batchNo) query.batchNo = { $regex: batchNo, $options: 'i' };
    if (teaType) query.teaType = { $regex: teaType, $options: 'i' };

    const traces = await Trace.find(query)
      .skip((page - 1) * limit)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    const total = await Trace.countDocuments(query);

    res.json({ data: traces, total, page, limit });
  } catch (error) {
    res.status(500).json({ message: '获取追溯码列表失败', error: error.message });
  }
});

module.exports = router;
