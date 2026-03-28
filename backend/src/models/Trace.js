const mongoose = require('mongoose');

const traceSchema = new mongoose.Schema({
  // 追溯码
  code: { type: String, required: true, unique: true },
  // 关联仓库记录
  warehouseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Warehouse', required: true },
  // 茶叶品种
  teaType: { type: String, required: true },
  // 等级
  grade: { type: String, required: true },
  // 批次号
  batchNo: { type: String, required: true },
  // 生产信息
  production: {
    // 加工批次
    processingBatch: { type: String },
    // 加工日期
    processingDate: { type: Date },
    // 加工人员
    operator: { type: String }
  },
  // 原料信息
  rawMaterial: {
    // 收购记录
    purchaseIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Purchase' }],
    // 供应商
    supplier: { type: String },
    // 品种
    teaType: { type: String }
  },
  // 质检信息
  quality: {
    // 质检日期
    inspectionDate: { type: Date },
    // 综合评分
    totalScore: { type: Number },
    // 等级
    grade: { type: String }
  },
  // 创建时间
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Trace', traceSchema);
