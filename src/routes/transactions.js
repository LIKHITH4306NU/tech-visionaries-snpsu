const express = require('express');
const Transaction = require('../models/Transaction');
const Order = require('../models/Order');
const auth = require('../middleware/auth');

const router = express.Router();

router.post('/', auth, async (req, res) => {
  try {
    const { orderId, amount, paymentMethod, status } = req.body;

    if (!orderId || !amount) {
      return res.status(400).json({ message: 'Order ID and amount are required' });
    }

    const order = await Order.findOne({ _id: orderId, farmer: req.user.userId });
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    const transaction = await Transaction.create({
      order: orderId,
      farmer: req.user.userId,
      amount,
      paymentMethod: paymentMethod || 'cash',
      status: status || 'pending',
    });

    res.status(201).json(transaction);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/', auth, async (req, res) => {
  try {
    const transactions = await Transaction.find({ farmer: req.user.userId })
      .populate('order')
      .populate('farmer', 'name email phone');
    res.json(transactions);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
