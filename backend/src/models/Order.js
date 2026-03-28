const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  // 订单编号
  orderNo: { type: String, required: true, unique: true },
  // 订单日期
  date: { type: Date, default: Date.now },
  // 关联客户
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true },
  customerName: { type: String, required: true },
  // 订单明细
  items: [{
    // 关联仓库记录
    warehouseId: { type: mongoose.Schema.Types.ObjectId, ref: 'Warehouse' },
    // 茶叶品种
    teaType: { type: String, required: true },
    // 批次号
    batchNo: { type: String },
    // 追溯码
    traceCode: { type: String },
    // 数量(斤)
    quantity: { type: Number, required: true },
    // 单价
    unitPrice: { type: Number, required: true },
    // 小计
    subtotal: { type: Number, required: true }
  }],
  // 订单总金额
  totalAmount: { type: Number, required: true },
  // 已付金额
  paidAmount: { type: Number, default: 0 },
  // 订单状态: pending-待确认, confirmed-已确认, shipped-已发货, completed-已完成, cancelled-已取消
  status: { type: String, enum: ['pending', 'confirmed', 'shipped', 'completed', 'cancelled'], default: 'pending' },
  // 收货地址
  shippingAddress: { type: String },
  // 备注
  remark: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Order', orderSchema);
