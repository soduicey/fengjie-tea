const mongoose = require('mongoose');

const qualitySchema = new mongoose.Schema({
  // 质检日期
  date: { type: Date, default: Date.now },
  // 关联加工批次
  processingId: { type: mongoose.Schema.Types.ObjectId, ref: 'Processing', required: true },
  batchNo: { type: String, required: true },
  // 茶叶品种
  teaType: { type: String, required: true },
  // 送检重量(斤)
  sampleWeight: { type: Number, required: true },
  // 合格重量(斤)
  qualifiedWeight: { type: Number },
  // 外观评分(1-10)
  appearanceScore: { type: Number, min: 1, max: 10 },
  // 汤色评分(1-10)
  liquidScore: { type: Number, min: 1, max: 10 },
  // 香气评分(1-10)
  aromaScore: { type: Number, min: 1, max: 10 },
  // 滋味评分(1-10)
  tasteScore: { type: Number, min: 1, max: 10 },
  // 叶底评分(1-10)
  leafScore: { type: Number, min: 1, max: 10 },
  // 综合评分
  totalScore: { type: Number },
  // 判定等级: 特级/一级/二级/三级/不合格
  grade: { type: String, enum: ['特级', '一级', '二级', '三级', '不合格'], default: '一级' },
  // 质检员
  inspector: { type: String },
  // 备注
  remark: { type: String },
  // 状态: pending-待判定, passed-合格, failed-不合格
  status: { type: String, enum: ['pending', 'passed', 'failed'], default: 'pending' },
  createdAt: { type: Date, default: Date.now }
});

// 保存前自动计算总分
qualitySchema.pre('save', function(next) {
  const scores = [this.appearanceScore, this.liquidScore, this.aromaScore, this.tasteScore, this.leafScore];
  this.totalScore = scores.reduce((a, b) => a + b, 0) / scores.length;
  next();
});

module.exports = mongoose.model('Quality', qualitySchema);
