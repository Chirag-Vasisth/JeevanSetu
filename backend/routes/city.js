import express from 'express';
const router = express.Router();

let cityState = {
  loadImbalanceIndex: 82,
  activeDiversions: 1,
  crisisLevel: 'Yellow', // Normal, Yellow, Red
  surgeSimulationActive: false
};

// Get city overview
router.get('/overview', (req, res) => {
  res.json({ success: true, data: cityState });
});

// Simulate Surge Event
router.post('/simulate-surge', (req, res) => {
  const { percentage } = req.body;
  if (!percentage) return res.status(400).json({ success: false, message: 'Percentage is required' });
  
  cityState.surgeSimulationActive = true;
  cityState.loadImbalanceIndex = Math.min(100, cityState.loadImbalanceIndex + percentage);
  
  if (cityState.loadImbalanceIndex > 90) {
    cityState.crisisLevel = 'Red';
  }
  
  res.json({ success: true, data: cityState });
});

// Reset Surge Event
router.post('/reset-surge', (req, res) => {
  cityState.surgeSimulationActive = false;
  cityState.loadImbalanceIndex = 82; // Reset to mock baseline
  cityState.crisisLevel = 'Yellow';
  res.json({ success: true, data: cityState });
});

export default router;
