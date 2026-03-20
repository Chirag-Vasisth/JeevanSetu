import express from 'express';
import Inventory from '../models/Inventory.js';
const router = express.Router();

// Get inventory
router.get('/', async (req, res) => {
  try {
    const inventory = await Inventory.find();
    res.json({ success: true, data: inventory });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Update inventory stock (e.g., consumption or restock)
router.patch('/:id/stock', async (req, res) => {
  try {
    const { stockUpdate } = req.body; // positive for restock, negative for consumption
    const item = await Inventory.findOne({ id: req.params.id });
    if (!item) return res.status(404).json({ success: false, message: 'Item not found' });
    
    item.stock += stockUpdate;
    item.depletionDays = parseFloat((item.stock / item.consumptionRate).toFixed(1));
    
    // Update status based on depletion days
    if (item.depletionDays < 2) item.status = 'Critical';
    else if (item.depletionDays < 5) item.status = 'Low Buffer';
    else item.status = 'Stable';

    await item.save();
    res.json({ success: true, data: item });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
