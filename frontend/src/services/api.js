const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const api = {
  // Hospitals
  getHospitals: async () => {
    const res = await fetch(`${API_URL}/hospitals`);
    return res.json();
  },
  getHospital: async (id) => {
    const res = await fetch(`${API_URL}/hospitals/${id}`);
    return res.json();
  },

  // Patients & Queue
  getPatientQueue: async () => {
    const res = await fetch(`${API_URL}/patients/queue`);
    return res.json();
  },
  registerPatient: async (patientData) => {
    const res = await fetch(`${API_URL}/patients/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(patientData)
    });
    return res.json();
  },

  // Inventory
  getInventory: async () => {
    const res = await fetch(`${API_URL}/inventory`);
    return res.json();
  },

  // City & Crisis
  getCityHeatmap: async () => {
    const res = await fetch(`${API_URL}/city/heatmap`);
    return res.json();
  },
  getCityOverview: async () => {
    const res = await fetch(`${API_URL}/city/overview`);
    return res.json();
  },
  simulateSurge: async (percentage) => {
    const res = await fetch(`${API_URL}/city/simulate-surge`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ percentage })
    });
    return res.json();
  },
  resetSurge: async () => {
    const res = await fetch(`${API_URL}/city/reset-surge`, {
      method: 'POST'
    });
    return res.json();
  }
};
