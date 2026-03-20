import mongoose from 'mongoose';

const inventorySchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  item: { type: String, required: true },
  category: { type: String, enum: ['Critical', 'Consumable'], required: true },
  stock: { type: Number, default: 0 },
  consumptionRate: { type: Number, default: 0 },
  depletionDays: { type: Number, default: 0 },
  status: { type: String, enum: ['Critical', 'Low Buffer', 'Stable'], default: 'Stable' }
});

const Inventory = mongoose.model('Inventory', inventorySchema);
export default Inventory;
