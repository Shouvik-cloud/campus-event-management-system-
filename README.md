# Campus Event Management System (CEMS)

A complete full-stack web application for managing university events with role-based access for Students, Organizers, and Admins.

## 🚀 Features

- **Authentication:** Secure Login/Register with JWT.
- **Roles:**
  - **Student:** View approved events, register for events, and provide feedback.
  - **Organizer:** Create events, track registrations, and manage own events.
  - **Admin:** Approve or reject pending events from organizers.
- **Design:** Modern glassmorphism UI with dark mode, animations, and responsive layout.
- **Tech Stack:** Node.js, Express, MongoDB, React (Vite).

## 🛠️ Prerequisites

- **Node.js** (v14 or higher)
- **MongoDB** (Local instance or Atlas URI)

## 📦 Installation & Setup

### 1. Clone the repository
```bash
# Navigate to the project folder
cd CEM
```

### 2. Backend Setup
```bash
cd backend
npm install
```
- Create a `.env` file in the `backend` folder (already created) and ensure `MONGODB_URI` is correct.
- Start the backend server:
```bash
npm run dev # uses nodemon
# OR
node server.js
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
npm run dev
```
- The frontend will be available at `http://localhost:5173`.

## 🔑 Default Roles
- You can register as either a **Student** or **Organizer** via the Sign Up page.
- To create an **Admin**, you can manually change a user's role in the MongoDB database to `admin`.

## 🎨 Design Aesthetic
Built with a "Cosmic Campus" theme featuring:
- Backdrop blurs (Glassmorphism)
- Indigo & Cyan neon gradients
- Framer Motion animations
- Lucide React iconography
