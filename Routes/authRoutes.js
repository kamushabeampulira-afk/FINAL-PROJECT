const express = require('express');
const router = express.Router();
const Sale = require('../models/Sale');
const Product = require('../models/Product'); // optional, to fetch product details

router.post('/', async (req, res) => {
  try {
    const {
      productId,
      quantity,
      customerName,
      customerPhone,
      paymentMethod,
      deliveryRequired
    } = req.body;

    // Check if product exists and get its price (you might want to verify stock)
    const product = await Product.findById(productId);
    if (!product) {
      return res.render('sales', { error: 'Product not found' });
    }

    // Calculate totals
    const unitPrice = product.price;   // from the Product model
    const totalAmount = unitPrice * quantity;
    const deliveryFee = deliveryRequired ? (totalAmount >= 500000 ? 0 : 30000) : 0;
    const finalTotal = totalAmount + deliveryFee;

    // Create a new sale document
    const newSale = new Sale({
      product: productId,
      quantity,
      unitPrice,
      totalAmount: finalTotal,
      customerName,
      customerPhone: customerPhone || '',
      paymentMethod,
      deliveryRequired: !!deliveryRequired,
      deliveryFee,
      status: paymentMethod === 'Credit' ? 'Pending' : 'Paid'
    });

    await newSale.save();

    // Redirect or re‑render with success message
    res.redirect('/sales');
  } catch (error) {
    console.error(error);
    res.render('sales', { error: error.message });
  }
});

module.exports = router;