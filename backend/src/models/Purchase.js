const mongoose = require('mongoose');

const purchaseSchema = new mongoose.Schema({
  // 收购日期
  date: { type: Date, default: Date.now },
  // 供应商/茶农名称
  supplier: { type: String, required: true },
  // 联系电话
  phone: { type: String },
  // 茶叶品种
  teaType: { type: String, required: true },
  // 鲜叶等级
  grade: { type: String, enum: ['特级', '一级', '二级', '三级'], default: '一级' },
  // 收购重量(斤)
  weight: { type: Number, required: true },
  // 单价(元/斤)
  unitPrice: { type: Number, required: true },
  // 总金额
  totalAmount: { type: Number, required: true },
  // 备注
  remark: { type: String },
  // 状态: pending-待加工, processing-加工中, completed-已加工
  status: { type: String, enum: ['pending', 'processing', 'completed'], default: 'pending' },
  // 关联加工批次
  processingBatch: { type: mongoose.Schema.Types.ObjectId, ref: 'Processing' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Purchase', purchaseSchema);
