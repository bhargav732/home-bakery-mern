const mongoose = require('mongoose');

const ingredientSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true, trim: true },
    unit: { type: String, required: true, enum: ['kg', 'g', 'L', 'ml', 'pcs', 'pack'] },
    quantityInStock: { type: Number, required: true, min: 0 },
    reorderLevel: { type: Number, required: true, min: 0 },
    costPerUnit: { type: Number, required: true, min: 0 },
    supplier: { type: String, trim: true, default: '' }
  },
  { timestamps: true }
);

ingredientSchema.virtual('isLowStock').get(function () {
  return this.quantityInStock <= this.reorderLevel;
});

ingredientSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('Ingredient', ingredientSchema);
