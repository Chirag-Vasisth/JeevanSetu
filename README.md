# JEEVANsetu - Healthcare Intelligence Platform

JEEVANsetu is a city-wide healthcare intelligence and predictive load-balancing platform designed to handle OPD queues, emergency admissions, hospital bed availability, and resource inventory during both normal operations and crisis scenarios (e.g., pandemics, mass casualties).

## Key Features Built
- **Live Intelligence Command Center**: A high-tech real-time dashboard for City Admins with **5-second polling**, featuring city-wide hospital stress maps, load imbalance index, and emergency resource tracking.
- **Real-Time Landing Page**: Dynamic entry page with **10-second auto-stats** (total beds, emergency load) synchronized with the backend.
- **Premium Glassmorphism UI**: A high-fidelity, futuristic dark theme utilizing glass effects, mesh gradients, and micro-animations for an impactful user experience.
- **Smart Admission Engine**: AI-assisted triage that allocates patients to wards based on severity and real-time bed availability.
- **Adaptive OPD Queue**: Prioritizes waiting patients using a clinical severity score + wait time algorithm.
- **Inventory Intelligence**: Tracks critical resources (oxygen, ICU beds, consumables) with predictive burn-rate and depletion warnings.
- **Crisis Mode Engine**: Automated trigger protocols that activate when city-wide thresholds (like 95% ICU capacity) are breached.
- **Hospital Resource Seeding**: Integrated with real-world hospital telemetry data for AIIMS, Safdarjung, Max, Apollo, and other major centers.

## Tech Stack
- **Frontend**: React, Vite, Tailwind CSS, Recharts, Lucide Icons, React Router.
- **Backend**: Node.js, Express.js (ES Modules), REST APIs.
- **Database**: MongoDB (Atlas/Local) for real-time telemetry and resource persistence.

## How to Run the Project Locally

You will need to run both the backend server and the frontend development server.

### 1. Start the Backend API Server
Open a terminal in the root directory and navigate to the backend:
```bash
cd backend
npm install
node seed.js  # Optional: Seed real hospital data
npm start
```
The backend API will run on `http://localhost:5000`.

### 2. Start the Frontend App
Open a second terminal in the root directory and navigate to the frontend:
```bash
cd frontend
npm install
npm run dev
```
The application will be accessible at `http://localhost:5173`. 

### 3. Usage & Testing
- Upon opening the app, you will see a Role Selection Screen.
- Select any role (e.g., **City Admin** or **Hospital Admin**) to access that specific portal.
- All dashboards are now fully integrated with the Node.js backend to fetch live mock data, including patient queues, inventory depletion rates, and city stress metrics.
