import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Patient from './models/Patient.js';
import Hospital from './models/Hospital.js';
import Inventory from './models/Inventory.js';
import City from './models/City.js';

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB for seeding...');

    // Clear existing data
    await Patient.deleteMany({});
    await Hospital.deleteMany({});
    await Inventory.deleteMany({});
    await City.deleteMany({});

    // Seed Patients
    await Patient.create([
      { id: 'P-101', name: 'Anonymous', severity: 'Critical', dept: 'Cardiology', status: 'Waiting', timeAdded: new Date(Date.now() - 15 * 60000) },
      { id: 'P-102', name: 'Anonymous', severity: 'Stable', dept: 'Orthopedics', status: 'In Consultation', timeAdded: new Date(Date.now() - 45 * 60000) }
    ]);

    // Seed Hospitals
    await Hospital.create([
      { id: 'H-001', name: 'AIIMS Delhi', type: 'Government', stressLevel: 95, bedsAvailable: { icu: 12, general: 156, oxygen: 42 } },
      { id: 'H-002', name: 'Safdarjung Hospital', type: 'Government', stressLevel: 88, bedsAvailable: { icu: 8, general: 210, oxygen: 65 } },
      { id: 'H-003', name: 'Lok Nayak Hospital', type: 'Government', stressLevel: 72, bedsAvailable: { icu: 25, general: 340, oxygen: 120 } },
      { id: 'H-004', name: 'Indraprastha Apollo', type: 'Private', stressLevel: 82, bedsAvailable: { icu: 15, general: 110, oxygen: 45 } },
      { id: 'H-005', name: 'Max Super Speciality, Saket', type: 'Private', stressLevel: 78, bedsAvailable: { icu: 22, general: 185, oxygen: 60 } },
      { id: 'H-006', name: 'Sir Ganga Ram Hospital', type: 'Private', stressLevel: 65, bedsAvailable: { icu: 18, general: 220, oxygen: 85 } },
      { id: 'H-007', name: 'Fortis Escorts Heart Institute', type: 'Private', stressLevel: 91, bedsAvailable: { icu: 5, general: 45, oxygen: 12 } }
    ]);

    // Seed Inventory
    await Inventory.create([
      { id: 'INV-01', item: 'Oxygen Cylinders', category: 'Critical', stock: 45, consumptionRate: 15, depletionDays: 3, status: 'Low Buffer' },
      { id: 'INV-02', item: 'N95 Masks', category: 'Consumable', stock: 1200, consumptionRate: 200, depletionDays: 6, status: 'Stable' }
    ]);

    // Seed City
    await City.create({
      loadImbalanceIndex: 82,
      activeDiversions: 1,
      crisisLevel: 'Yellow',
      surgeSimulationActive: false
    });

    console.log('Data Seeded Successfully!');
    process.exit();
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
