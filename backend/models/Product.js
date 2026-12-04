const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    category: {
      type: String,
      enum: ['Cakes', 'Bread', 'Pastries', 'Cookies', 'Cupcakes', 'Custom'],
      required: true
    },
    price: { type: Number, required: true, min: 0 },
    unit: { type: String, default: 'piece' },
    dietaryTags: [{ type: String }],
    prepHours: { type: Number, default: 24 },
    imageUrl: { type: String, default: '' },
    isAvailable: { type: Boolean, default: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Product', productSchema);
