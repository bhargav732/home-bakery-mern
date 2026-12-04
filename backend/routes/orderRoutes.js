const express = require('express');
const Order = require('../models/Order');
const Product = require('../models/Product');
const Ingredient = require('../models/Ingredient');
const { protect, bakerOnly } = require('../middleware/auth');

const router = express.Router();

router.post('/', protect, async (req, res) => {
  try {
    const { items, deliveryType, deliveryAddress, scheduledDate, customNotes } = req.body;
    if (!items || items.length === 0) {
      return res.status(400).json({ message: 'Order must contain at least one item' });
    }

    let totalAmount = 0;
    const verifiedItems = [];

    for (const item of items) {
      const product = await Product.findById(item.product);
      if (!product || !product.isAvailable) {
        return res.status(400).json({ message: `Product unavailable: ${item.name || item.product}` });
      }
      totalAmount += product.price * item.quantity;
      verifiedItems.push({
        product: product._id,
        name: product.name,
        quantity: item.quantity,
        price: product.price
      });
    }

    const order = await Order.create({
      customer: req.user._id,
      items: verifiedItems,
      totalAmount,
      deliveryType,
      deliveryAddress,
      scheduledDate,
      customNotes
    });

    res.status(201).json(order);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.get('/my', protect, async (req, res) => {
  try {
    const orders = await Order.find({ customer: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/', protect, bakerOnly, async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('customer', 'name email phone')
      .sort({ scheduledDate: 1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/stats', protect, bakerOnly, async (req, res) => {
  try {
    const orders = await Order.find();
    const ingredients = await Ingredient.find();
    const lowStock = ingredients.filter((i) => i.quantityInStock <= i.reorderLevel);

    const totalRevenue = orders
      .filter((o) => o.status !== 'Cancelled')
      .reduce((sum, o) => sum + o.totalAmount, 0);

    const activeOrders = orders.filter((o) =>
      ['Pending', 'Confirmed', 'Baking', 'Ready'].includes(o.status)
    ).length;

    res.json({
      totalOrders: orders.length,
      activeOrders,
      totalRevenue,
      lowStockCount: lowStock.length,
      lowStockItems: lowStock
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.patch('/:id/status', protect, bakerOnly, async (req, res) => {
  try {
    const { status, paymentStatus } = req.body;
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });

    if (status) order.status = status;
    if (paymentStatus) order.paymentStatus = paymentStatus;
    await order.save();

    res.json(order);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
