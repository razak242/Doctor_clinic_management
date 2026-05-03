# 🏥 ClinicCare Management System (MERN Stack)

A professional, full-stack clinic management system designed for doctors to manage patient records, track appointments, and maintain medical history with cloud-based persistence.

---

## 🌟 Key Features

- **🔐 Secure Authentication**: JWT-based login system for doctors.
- **📊 Interactive Dashboard**: Real-time overview of today's appointments and patient statistics.
- **📋 Patient Management**: Full CRUD operations for patient profiles, medical conditions, and blood groups.
- **📁 Medical Reports**: Upload and manage patient medical reports and prescriptions.
- **📅 Appointment Tracking**: Manage daily schedules and appointment statuses.
- **☁️ Cloud Database**: Integrated with MongoDB Atlas for 24/7 data availability.
- **🎨 Modern UI**: Responsive, premium design built with React and smooth CSS animations.

---

## 🛠️ Tech Stack

- **Frontend**: React.js, Vite, Axios, React Router, TailwindCSS/Vanilla CSS
- **Backend**: Node.js, Express.js
- **Database**: MongoDB Atlas (Mongoose)
- **Security**: JWT (JSON Web Tokens), Bcrypt.js

---

## 🚀 Getting Started

### 1. Clone the repository
```bash
git clone <your-repository-url>
cd Doctor_project
```

### 2. Backend Setup
```bash
cd backend
npm install
```
Create a `.env` file in the `backend` folder:
```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=supersecret_clinic_key_2026
```
Start the backend:
```bash
npm run dev
```

### 3. Frontend Setup
```bash
# From the root folder
npm install
npm run dev
```

---

## 🔑 Default Credentials

- **Username**: `doctor@gmail.com`
- **Password**: `123456`

---

## 📁 Project Structure

```text
Doctor_project/
├── backend/            # Express server & API routes
│   ├── models/         # MongoDB Schemas
│   ├── routes/         # API Endpoints
│   └── server.js       # Entry point
├── src/                # React Frontend
│   ├── components/     # Reusable UI Components
│   ├── context/        # Auth State Management
│   ├── pages/          # Full Page Views
│   └── services/       # API Integration (Axios)
└── README.md
```

---

## 📜 License
This project is for educational/submission purposes.
