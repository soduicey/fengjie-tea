const mongoose = require('mongoose');

const warehouseSchema = new mongoose.Schema({
  // 入库日期
  date: { type: Date, default: Date.now },
  // 关联质检记录
  qualityId: { type: mongoose.Schema.Types.ObjectId, ref: 'Quality', required: true },
  // 批次号
  batchNo: { type: String, required: true },
  // 茶叶品种
  teaType: { type: String, required: true },
  // 入库等级
  grade: { type: String, required: true },
  // 入库重量(斤)
  weight: { type: Number, required: true },
  // 仓库位置
  location: { type: String },
  // 追溯码
  traceCode: { type: String },
  // 单价(元/斤)
  unitPrice: { type: Number },
  // 库存状态: in_stock-库存, reserved-预留, sold-已售完
  status: { type: String, enum: ['in_stock', 'reserved', 'sold_out'], default: 'in_stock' },
  // 备注
  remark: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Warehouse', warehouseSchema);
