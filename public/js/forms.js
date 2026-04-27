router.post('/new', async (req, res) => {
  try {
    const { product, quantity, customerName, paymentMethod, deliveryRequired } = req.body;
    // Find product to get unit price (optional – you can also have a hidden input for it)
    const productDoc = await Product.findById(product);
    if (!productDoc) return res.render('sales', { error: 'Product not found' });

    const unitPrice = productDoc.price;
    const totalAmount = unitPrice * quantity;
    const deliveryFee = deliveryRequired ? (totalAmount >= 500000 ? 0 : 30000) : 0;

    const newSale = new Sale({
      product,
      quantity,
      customerName: customerName || 'Walk-in Customer',
      paymentMethod,
      unitPrice,
      totalAmount: totalAmount + deliveryFee,
      deliveryRequired: !!deliveryRequired,
      deliveryFee,
      status: paymentMethod === 'Credit' ? 'Pending' : 'Paid'
    });

    await newSale.save();
    res.redirect('/sales');
  } catch (error) {
    console.error(error);
    res.render('sales', { error: error.message });
  }
});