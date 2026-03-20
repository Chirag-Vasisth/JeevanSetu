import express from 'express';
import Hospital from '../models/Hospital.js';
const router = express.Router();

// Get all hospitals
router.get('/', async (req, res) => {
  try {
    const hospitals = await Hospital.find();
    res.json({ success: true, data: hospitals });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get specific hospital by ID
router.get('/:id', async (req, res) => {
  try {
    const hospital = await Hospital.findOne({ id: req.params.id });
    if (!hospital) return res.status(404).json({ success: false, message: 'Hospital not found' });
    res.json({ success: true, data: hospital });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Update hospital stress level
router.patch('/:id/stress', async (req, res) => {
  try {
    const { stressLevel } = req.body;
    const hospital = await Hospital.findOneAndUpdate(
      { id: req.params.id },
      { stressLevel },
      { new: true }
    );
    
    if (!hospital) return res.status(404).json({ success: false, message: 'Hospital not found' });
    
    res.json({ success: true, data: hospital });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
