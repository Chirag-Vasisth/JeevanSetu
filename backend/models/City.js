import mongoose from 'mongoose';

const citySchema = new mongoose.Schema({
  loadImbalanceIndex: { type: Number, default: 82 },
  activeDiversions: { type: Number, default: 0 },
  crisisLevel: { type: String, enum: ['Normal', 'Yellow', 'Red'], default: 'Yellow' },
  surgeSimulationActive: { type: Boolean, default: false }
});

const City = mongoose.model('City', citySchema);
export default City;
