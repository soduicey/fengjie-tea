const mongoose = require('mongoose');

const inventorySchema = new mongoose.Schema({
  // 关联仓库记录
  warehouseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Warehouse', required: true },
  // 批次号
  batchNo: { type: String, required: true },
  // 茶叶品种
  teaType: { type: String, required: true },
  // 等级
  grade: { type: String, required: true },
  // 当前库存(斤)
  currentStock: { type: Number, required: true },
  // 单价(元/斤)
  unitPrice: { type: Number, required: true },
  // 追溯码
  traceCode: { type: String },
  // 出入库记录
  records: [{
    // 类型: in-入库, out-出库
    type: { type: String, enum: ['in', 'out'], required: true },
    // 数量
    quantity: { type: Number, required: true },
    // 关联订单(出库时)
    orderId: { type: mongoose.Schema.Types.ObjectId, ref: 'Order' },
    // 备注
    remark: { type: String },
    // 操作时间
    date: { type: Date, default: Date.now }
  }],
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Inventory', inventorySchema);
