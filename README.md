# Real-Time Chat Application

A full-stack real-time chat application built using React, Node.js, Express, MongoDB, and Socket.IO. Users can register, log in, view other users, and exchange messages instantly.

## Features

- User registration and login
- Secure authentication using JWT and HTTP-only cookies
- Protected routes
- Real-time one-to-one messaging using Socket.IO
- Persistent message storage with MongoDB
- Online/offline user indicators
- Responsive chat interface
- User profile avatars

## Tech Stack

**Frontend**
- React.js
- Vite
- Tailwind CSS
- Axios
- React Router
- Socket.IO Client
- Lucide React

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- Socket.IO
- JWT
- bcryptjs

## Project Structure

```text
Real Time Chat App/
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── socket/
│   └── server.js
│
├── frontend/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── pages/
│       └── services/
│
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd "Real Time Chat App"
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=8080
MONGO_URI=your_mongodb_connection_string
JWT_SECRET_KEY=your_secret_key
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend will run at:

`http://localhost:5173`

## Environment Variables

Configure your own MongoDB connection string and JWT secret in the backend `.env` file.

Never upload your `.env` file or expose your credentials publicly.

## Author

Developed as a full-stack real-time chat application project.
