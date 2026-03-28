const mongoose = require('mongoose');

const processingSchema = new mongoose.Schema({
  // 批次号
  batchNo: { type: String, required: true, unique: true },
  // 加工日期
  date: { type: Date, default: Date.now },
  // 茶叶品种
  teaType: { type: String, required: true },
  // 原料重量(斤)
  inputWeight: { type: Number, required: true },
  // 成品重量(斤)
  outputWeight: { type: Number },
  // 萎凋
  withering: {
    duration: { type: Number }, // 时长(小时)
    status: { type: String, enum: ['pending', 'done'], default: 'pending' },
    remark: { type: String }
  },
  // 杀青
  fixing: {
    temperature: { type: Number }, // 温度(℃)
    duration: { type: Number }, // 时长(分钟)
    status: { type: String, enum: ['pending', 'done'], default: 'pending' },
    operator: { type: String },
    remark: { type: String }
  },
  // 揉捻
  rolling: {
    duration: { type: Number }, // 时长(分钟)
    pressure: { type: String }, // 压力程度
    status: { type: String, enum: ['pending', 'done'], default: 'pending' },
    operator: { type: String },
    remark: { type: String }
  },
  // 干燥
  drying: {
    temperature: { type: Number }, // 温度(℃)
    duration: { type: Number }, // 时长(分钟)
    status: { type: String, enum: ['pending', 'done'], default: 'pending' },
    operator: { type: String },
    remark: { type: String }
  },
  // 加工人员
  operator: { type: String },
  // 状态: processing-加工中, completed-已完成
  status: { type: String, enum: ['processing', 'completed'], default: 'processing' },
  // 关联收购记录
  purchaseIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Purchase' }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Processing', processingSchema);
