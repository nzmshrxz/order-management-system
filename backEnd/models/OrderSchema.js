const mongoose = require('mongoose')

const orderSchema  = new mongoose.Schema({
  orderId: String,
  customerName: String,
  orderAmount: Number,
  orderDate: {type: Date, default: Date.now},
  invoiceFileUrl: String,
});

module.exports = mongoose.model('Order', orderSchema)