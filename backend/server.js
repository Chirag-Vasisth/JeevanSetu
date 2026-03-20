import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import { db } from './config/firebase.js';

import hospitalRoutes from './routes/hospitals.js';
import patientRoutes from './routes/patients.js';
import inventoryRoutes from './routes/inventory.js';
import cityRoutes from './routes/city.js';

// Setup basic environment
dotenv.config();

// Connect to Database
connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Basic health check route
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'JEEVANsetu API is running' });
});

// Import basic routes later
app.use('/api/hospitals', hospitalRoutes);
app.use('/api/patients', patientRoutes);
app.use('/api/inventory', inventoryRoutes);
app.use('/api/city', cityRoutes);

// Mock route for early frontend integration testing
app.get('/api/city/heatmap', (req, res) => {
  res.json({
    hospitals: [
      { id: 'h1', name: 'AIIMS Delhi', lat: 28.5672, lng: 77.2100, stressScore: 92, status: 'red' },
      { id: 'h2', name: 'Safdarjung Hospital', lat: 28.5684, lng: 77.2057, stressScore: 85, status: 'red' },
      { id: 'h3', name: 'RML Hospital', lat: 28.6263, lng: 77.1994, stressScore: 60, status: 'yellow' },
      { id: 'h4', name: 'Lok Nayak Hospital', lat: 28.6385, lng: 77.2384, stressScore: 45, status: 'green' }
    ],
    imbalanceIndex: 42,
    cityTotalBeds: { icu: 450, general: 2100 }
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
