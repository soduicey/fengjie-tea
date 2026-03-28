const express = require('express');
const Inventory = require('../models/Inventory');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// 获取库存列表
router.get('/', authMiddleware, async (req, res) => {
  try {
    const { batchNo, teaType, page = 1, limit = 10 } = req.query;
    const query = {};
    
    if (batchNo) query.batchNo = { $regex: batchNo, $options: 'i' };
    if (teaType) query.teaType = { $regex: teaType, $options: 'i' };

    const inventories = await Inventory.find(query)
      .skip((page - 1) * limit)
      .limit(parseInt(limit))
      .sort({ updatedAt: -1 });

    const total = await Inventory.countDocuments(query);

    res.json({ data: inventories, total, page, limit });
  } catch (error) {
    res.status(500).json({ message: '获取库存失败', error: error.message });
  }
});

// 获取单个库存
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const inventory = await Inventory.findById(req.params.id);
    if (!inventory) {
      return res.status(404).json({ message: '库存不存在' });
    }
    res.json(inventory);
  } catch (error) {
    res.status(500).json({ message: '获取库存失败' });
  }
});

// 创建库存记录（入库）
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { warehouseId, batchNo, teaType, grade, currentStock, unitPrice, traceCode } = req.body;

    const inventory = new Inventory({
      warehouseId,
      batchNo,
      teaType,
      grade,
      currentStock,
      unitPrice,
      traceCode,
      records: [{
        type: 'in',
        quantity: currentStock,
        remark: '初始入库'
      }]
    });

    await inventory.save();
    res.status(201).json({ message: '库存创建成功', data: inventory });
  } catch (error) {
    res.status(500).json({ message: '创建库存失败', error: error.message });
  }
});

// 出库
router.post('/:id/out', authMiddleware, async (req, res) => {
  try {
    const { quantity, orderId, remark } = req.body;

    const inventory = await Inventory.findById(req.params.id);
    if (!inventory) {
      return res.status(404).json({ message: '库存不存在' });
    }

    if (inventory.currentStock < quantity) {
      return res.status(400).json({ message: '库存不足' });
    }

    inventory.currentStock -= quantity;
    inventory.records.push({
      type: 'out',
      quantity,
      orderId,
      remark
    });

    await inventory.save();

    res.json({ message: '出库成功', data: inventory });
  } catch (error) {
    res.status(500).json({ message: '出库失败', error: error.message });
  }
});

// 库存统计
router.get('/stats/summary', authMiddleware, async (req, res) => {
  try {
    const totalInventory = await Inventory.aggregate([
      {
        $group: {
          _id: null,
          totalStock: { $sum: '$currentStock' },
          totalValue: { $sum: { $multiply: ['$currentStock', '$unitPrice'] } }
        }
      }
    ]);

    const byTeaType = await Inventory.aggregate([
      {
        $group: {
          _id: '$teaType',
          stock: { $sum: '$currentStock' },
          value: { $sum: { $multiply: ['$currentStock', '$unitPrice'] } }
        }
      }
    ]);

    res.json({
      totalInventory: totalInventory[0] || { totalStock: 0, totalValue: 0 },
      byTeaType
    });
  } catch (error) {
    res.status(500).json({ message: '获取库存统计失败', error: error.message });
  }
});

module.exports = router;
