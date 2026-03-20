import mongoose from 'mongoose';

const patientSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, default: 'Anonymous' },
  severity: { type: String, enum: ['Critical', 'Stable', 'Moderate'], default: 'Stable' },
  dept: { type: String, default: 'General' },
  status: { type: String, enum: ['Waiting', 'In Consultation', 'Admitted', 'Discharged'], default: 'Waiting' },
  timeAdded: { type: Date, default: Date.now }
});

const Patient = mongoose.model('Patient', patientSchema);
export default Patient;
