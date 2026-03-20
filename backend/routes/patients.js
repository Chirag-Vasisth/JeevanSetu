import express from 'express';
import Patient from '../models/Patient.js';
const router = express.Router();

// Get patients queue
router.get('/queue', async (req, res) => {
  try {
    const patients = await Patient.find().sort({ timeAdded: 1 });
    res.json({ success: true, data: patients });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Add patient to queue
router.post('/register', async (req, res) => {
  try {
    const { severity, dept } = req.body;
    
    // Get the highest current ID to increment (mocking the previous logic)
    const lastPatient = await Patient.findOne().sort({ id: -1 });
    let nextId = 'P-101';
    if (lastPatient && lastPatient.id.startsWith('P-')) {
      const lastNum = parseInt(lastPatient.id.split('-')[1]);
      nextId = `P-${lastNum + 1}`;
    }

    const newPatient = new Patient({
      id: nextId,
      name: 'Anonymous',
      severity: severity || 'Stable',
      dept: dept || 'General',
      status: 'Waiting',
      timeAdded: new Date()
    });

    await newPatient.save();
    res.status(201).json({ success: true, data: newPatient });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Update patient status (e.g. from Waiting to Admitted/Consultation)
router.patch('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    const patient = await Patient.findOneAndUpdate(
      { id: req.params.id },
      { status },
      { new: true }
    );
    
    if (!patient) return res.status(404).json({ success: false, message: 'Patient not found' });
    
    res.json({ success: true, data: patient });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
