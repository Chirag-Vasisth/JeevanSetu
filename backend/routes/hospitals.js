import express from 'express';
const router = express.Router();

// Mock database for now
const hospitals = [
  { id: '1', name: 'AIIMS Delhi', type: 'Government', stressLevel: 92, bedsAvailable: { icu: 0, general: 12, oxygen: 5 } },
  { id: '2', name: 'Lok Nayak Hospital', type: 'Government', stressLevel: 45, bedsAvailable: { icu: 15, general: 150, oxygen: 80 } },
  { id: '3', name: 'Max Super Speciality', type: 'Private', stressLevel: 68, bedsAvailable: { icu: 5, general: 30, oxygen: 15 } }
];

// Get all hospitals
router.get('/', (req, res) => {
  res.json({ success: true, data: hospitals });
});

// Get specific hospital by ID
router.get('/:id', (req, res) => {
  const hospital = hospitals.find(h => h.id === req.params.id);
  if (!hospital) return res.status(404).json({ success: false, message: 'Hospital not found' });
  res.json({ success: true, data: hospital });
});

// Update hospital stress level
router.patch('/:id/stress', (req, res) => {
  const { stressLevel } = req.body;
  const hospital = hospitals.find(h => h.id === req.params.id);
  if (!hospital) return res.status(404).json({ success: false, message: 'Hospital not found' });
  
  hospital.stressLevel = stressLevel;
  res.json({ success: true, data: hospital });
});

export default router;
