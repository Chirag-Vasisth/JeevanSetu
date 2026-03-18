# JEEVANsetu - Healthcare Intelligence Platform

JEEVANsetu is a city-wide healthcare intelligence and predictive load-balancing platform designed to handle OPD queues, emergency admissions, hospital bed availability, and resource inventory during both normal operations and crisis scenarios (e.g., pandemics, mass casualties).

## Key Features Built
- **City Command Center**: Real-time city-wide hospital stress maps, load imbalance index, and surge simulation engine.
- **Smart Admission Engine**: AI-assisted triage that allocates patients to wards based on severity and real-time bed availability.
- **Adaptive OPD Queue**: Prioritizes waiting patients using a clinical severity score + wait time algorithm.
- **Inventory Intelligence**: Tracks critical resources (oxygen, ICU beds, consumables) with predictive burn-rate and depletion warnings.
- **Crisis Mode Engine**: Automated trigger protocols that activate when city-wide thresholds (like 95% ICU capacity) are breached.
- **Role-Based Auth & Dashboards**: Dedicated interfaces for City Admins, Hospital Admins, Department Managers, and OPD Registration desks.

## Tech Stack
- **Frontend**: React, Vite, Tailwind CSS, Recharts, Lucide Icons, React Router.
- **Backend**: Node.js, Express.js (ES Modules), REST APIs.
- **Database**: Firebase / Firestore Ready (Scaffolded in config).

## How to Run the Project Locally

You will need to run both the backend server and the frontend development server.

### 1. Start the Backend API Server
Open a terminal in the root directory and navigate to the backend:
```bash
cd backend
npm install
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
