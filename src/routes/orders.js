const express = require('express');
const Order = require('../models/Order');
const auth = require('../middleware/auth');

const router = express.Router();

router.post('/', auth, async (req, res) => {
  try {
    const { items, totalAmount } = req.body;
    if (!items || !items.length) {
      return res.status(400).json({ message: 'Order items are required' });
    }
    if (!totalAmount) {
      return res.status(400).json({ message: 'Total amount is required' });
    }

    const order = await Order.create({
      farmer: req.user.userId,
      items,
      totalAmount,
    });

    res.status(201).json(order);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/', auth, async (req, res) => {
  try {
    const orders = await Order.find({ farmer: req.user.userId }).populate('farmer', 'name email phone');
    res.json(orders);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/:id', auth, async (req, res) => {
  try {
    const order = await Order.findOne({ _id: req.params.id, farmer: req.user.userId }).populate('farmer', 'name email phone');
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    res.json(order);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
