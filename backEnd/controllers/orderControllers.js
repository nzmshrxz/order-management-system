const OrderSchema = require('../models/OrderSchema');
const {v4: uuidv4} = require('uuid');


exports.createOrder = async (req,res)=>{
  try {
    const { customerName, orderAmount } = req.body;
    const invoiceFile = req.file ? req.file.path: null;

    const order = new OrderSchema({
      orderId: uuidv4(),
      customerName,
      orderAmount,
      invoiceFileUrl: invoiceFile
    })

    await order.save();
    res.status(201).json(order)
  } catch (error) {
    res.status(500).json({err: "Error creating Order"})
  }
}

exports.getAllOrders = async (req,res)=>{
  const allorder = await OrderSchema.find();
  res.json(allorder)
}

exports.getOrderById = async (req,res)=>{
  const order = await OrderSchema.findById(req.params.id)
  if(!order) return res.status(404).json({error: 'Order Not Found'})
  res.json(order)
}

exports.deleteOrder = async(req,res)=>{
  const order = await OrderSchema.findByIdAndDelete(req.params.id)
  if(!order) return res.status(404).json({error: 'Error deleting'})
  res.json(order)
}