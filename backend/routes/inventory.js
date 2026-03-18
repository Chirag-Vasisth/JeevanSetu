import express from 'express';
const router = express.Router();

let inventory = [
  { id: 'INV-01', item: 'Oxygen Cylinders', category: 'Critical', stock: 45, consumptionRate: 15, depletionDays: 3, status: 'Low Buffer' },
  { id: 'INV-02', item: 'N95 Masks', category: 'Consumable', stock: 1200, consumptionRate: 200, depletionDays: 6, status: 'Stable' }
];

// Get inventory
router.get('/', (req, res) => {
  res.json({ success: true, data: inventory });
});

// Update inventory stock (e.g., consumption or restock)
router.patch('/:id/stock', (req, res) => {
  const { stockUpdate } = req.body; // positive for restock, negative for consumption
  const item = inventory.find(i => i.id === req.params.id);
  if (!item) return res.status(404).json({ success: false, message: 'Item not found' });
  
  item.stock += stockUpdate;
  item.depletionDays = parseFloat((item.stock / item.consumptionRate).toFixed(1));
  
  // Update status based on depletion days
  if (item.depletionDays < 2) item.status = 'Critical';
  else if (item.depletionDays < 5) item.status = 'Low Buffer';
  else item.status = 'Stable';

  res.json({ success: true, data: item });
});

export default router;
