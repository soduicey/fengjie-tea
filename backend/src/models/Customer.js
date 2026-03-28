const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema({
  // 客户名称
  name: { type: String, required: true },
  // 联系电话
  phone: { type: String },
  // 地址
  address: { type: String },
  // 客户等级: vip-VIP客户, regular-普通客户, potential-潜在客户
  level: { type: String, enum: ['vip', 'regular', 'potential'], default: 'regular' },
  // 累计消费
  totalConsumption: { type: Number, default: 0 },
  // 备注
  remark: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Customer', customerSchema);
