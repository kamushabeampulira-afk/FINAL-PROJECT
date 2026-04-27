const mongoose = require('mongoose');

const saleSchema = new mongoose.Schema({
  // Which product was sold (reference to a Product model)
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',          
    required: true
  },

  // Quantity sold
  quantity: {
    type: Number,
    required: [true, 'Quantity is required'],
    min: [1, 'Quantity must be at least 1']
  },

  // Customer details
  customerName: {
    type: String,
    required: [true, 'Customer name is required'],
    trim: true,
    minlength: [2, 'Name must be at least 2 characters']
  },

  // Payment method
  paymentMethod: {
    type: String,
    required: [true, 'Payment method is required'],
    enum: ['Cash', 'Mobile Money', 'Credit', 'Deposit Scheme'],
    default: 'Cash'
  },

  // Financials
  unitPrice: {
    type: Number,
    required: true
  },
  totalAmount: {
    type: Number,
    required: true
  },

  // Delivery option
  deliveryRequired: {
    type: Boolean,
    default: false
  },
  deliveryFee: {
    type: Number,
    default: 0
  },

  // Status of the sale
  status: {
    type: String,
    enum: ['Paid', 'Pending', 'Scheme'],
    default: 'Paid'
  },

  // Sales attendant who recorded it (if you have user sessions)
  recordedBy: {
    type: String,
    default: 'ADMIN'
  },

  // Timestamps
  date: {
    type: Date,
    default: Date.now
  }
});

// Optional: pre‑save hook to calculate total if not provided
saleSchema.pre('validate', function (next) {
  if (this.unitPrice && this.quantity && !this.totalAmount) {
    this.totalAmount = this.unitPrice * this.quantity;
  }
  next();
});

const Sale = mongoose.model('Sale', saleSchema);

module.exports = Sale;