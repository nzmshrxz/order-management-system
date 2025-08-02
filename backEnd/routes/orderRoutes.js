const express = require('express')
const router = express.Router()
const upload = require('../middleware/upload')

const { createOrder, getAllOrders, getOrderById, deleteOrder } = require('../controllers/orderControllers')

router.post('/order', upload.single('invoice'), createOrder)
router.get('/orders', getAllOrders)
router.get('/orders/:id', getOrderById)
router.delete('/orders/:id', deleteOrder)

module.exports = router