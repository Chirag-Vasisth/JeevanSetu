import express from 'express';
import City from '../models/City.js';
const router = express.Router();

// Helper to get or create the single city state document
async function getCityState() {
  let state = await City.findOne();
  if (!state) {
    state = await City.create({
      loadImbalanceIndex: 82,
      activeDiversions: 1,
      crisisLevel: 'Yellow',
      surgeSimulationActive: false
    });
  }
  return state;
}

import Hospital from '../models/Hospital.js';

// Get city overview
router.get('/overview', async (req, res) => {
  try {
    const state = await getCityState();
    const hospitals = await Hospital.find();
    
    const totalBedsAvailable = hospitals.reduce((acc, h) => acc + (h.bedsAvailable.icu + h.bedsAvailable.general), 0);
    const criticalHospitals = hospitals.filter(h => h.stressLevel > 85).length;

    res.json({ 
      success: true, 
      data: {
        ...state.toObject(),
        totalBedsAvailable,
        criticalHospitals
      } 
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Simulate Surge Event
router.post('/simulate-surge', async (req, res) => {
  try {
    const { percentage } = req.body;
    if (!percentage) return res.status(400).json({ success: false, message: 'Percentage is required' });
    
    const state = await getCityState();
    state.surgeSimulationActive = true;
    state.loadImbalanceIndex = Math.min(100, state.loadImbalanceIndex + percentage);
    
    if (state.loadImbalanceIndex > 90) {
      state.crisisLevel = 'Red';
    }
    
    await state.save();
    res.json({ success: true, data: state });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Reset Surge Event
router.post('/reset-surge', async (req, res) => {
  try {
    const state = await getCityState();
    state.surgeSimulationActive = false;
    state.loadImbalanceIndex = 82; // Reset to mock baseline
    state.crisisLevel = 'Yellow';
    await state.save();
    res.json({ success: true, data: state });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
