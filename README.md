# Student Assistance & College Admin Portal

## Tech Stack
- **Frontend**: React, Tailwind CSS, Vite
- **Backend**: Node.js, Express, MongoDB
- **Auth**: JWT

## Setup Instructions

### Prerequisites
- Node.js installed
- MongoDB installed and running (default: localhost:27017)

### Installation

1. **Clone/Download the repository**

2. **Backend Setup**
   ```bash
   cd server
   npm install
   # Create .env file with:
   # MONGO_URI=mongodb://localhost:27017/college-portal
   # JWT_SECRET=your_secret_key
   npm start
   ```
   Server runs on `http://localhost:5000`

3. **Frontend Setup**
   ```bash
   cd client
   npm install
   npm run dev
   ```
   Client runs on `http://localhost:5173`

## Features
- Public Website with Government branding.
- Admin Dashboard to manage Admission, Syllabus, Fees, etc.
- Student Dashboard with Chatbot support.
- Chatbot answers queries about college info.