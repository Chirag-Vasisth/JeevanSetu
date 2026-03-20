import mongoose from 'mongoose';

const hospitalSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  type: { type: String, enum: ['Government', 'Private'], required: true },
  stressLevel: { type: Number, default: 0 },
  bedsAvailable: {
    icu: { type: Number, default: 0 },
    general: { type: Number, default: 0 },
    oxygen: { type: Number, default: 0 }
  }
});

const Hospital = mongoose.model('Hospital', hospitalSchema);
export default Hospital;
