import express from 'express';
const router = express.Router();

let patientsQueue = [
  { id: 'P-101', name: 'Anonymous', severity: 'Critical', dept: 'Cardiology', status: 'Waiting', timeAdded: new Date(Date.now() - 15 * 60000) },
  { id: 'P-102', name: 'Anonymous', severity: 'Stable', dept: 'Orthopedics', status: 'In Consultation', timeAdded: new Date(Date.now() - 45 * 60000) }
];

// Get patients queue
router.get('/queue', (req, res) => {
  res.json({ success: true, data: patientsQueue });
});

// Add patient to queue
router.post('/register', (req, res) => {
  const { severity, dept } = req.body;
  const newPatient = {
    id: `P-${100 + patientsQueue.length + 1}`,
    name: 'Anonymous',
    severity: severity || 'Stable',
    dept: dept || 'General',
    status: 'Waiting',
    timeAdded: new Date()
  };
  patientsQueue.push(newPatient);
  res.status(201).json({ success: true, data: newPatient });
});

// Update patient status (e.g. from Waiting to Admitted/Consultation)
router.patch('/:id/status', (req, res) => {
  const { status } = req.body;
  const patient = patientsQueue.find(p => p.id === req.params.id);
  if (!patient) return res.status(404).json({ success: false, message: 'Patient not found' });
  
  patient.status = status;
  res.json({ success: true, data: patient });
});

export default router;
