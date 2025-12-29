# College PYQ Management System(almost complete)

A full-stack MERN (MongoDB, Express, React, Node.js) application for managing college Previous Year Question Papers.

## Project Structure

```
college-pyq-system/
├── backend/
│   ├── src/
│   │   ├── config/          # Configuration files (database, JWT)
│   │   ├── controllers/     # Route controllers
│   │   ├── middleware/      # Auth and role middleware
│   │   ├── models/          # MongoDB models
│   │   ├── routes/          # API routes
│   │   ├── services/        # Business logic services
│   │   └── utils/           # Utility functions
│   ├── server.js            # Express server entry point
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── common/      # Reusable components
    │   │   ├── admin/       # Admin-specific components
    │   │   └── student/     # Student-specific components
    │   ├── pages/           # Page components
    │   ├── services/        # API services
    │   ├── hooks/           # Custom React hooks
    │   └── routes/          # Route protection components
    ├── index.html
    └── package.json
```

## Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/college-pyq
JWT_SECRET=your_jwt_secret_key_here_change_in_production
JWT_EXPIRE=7d
NODE_ENV=development
```

4. Make sure MongoDB is running on your system

5. Start the development server:
```bash
npm run dev
```

The backend server will run on `http://localhost:5000`

## Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the frontend directory (optional):
```env
VITE_API_URL=http://localhost:5000/api
```

4. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## Features

### Backend
- ✅ Express.js RESTful API
- ✅ MongoDB with Mongoose
- ✅ JWT Authentication
- ✅ Role-based access control (Student/Admin)
- ✅ MVC Architecture
- ✅ Password hashing with bcryptjs
- ✅ Error handling middleware

### Frontend
- ✅ React with Vite
- ✅ Tailwind CSS for styling
- ✅ React Router for navigation
- ✅ Protected routes
- ✅ Axios for API calls
- ✅ Authentication context/hooks
- ✅ Role-based route protection

## API Endpoints

### Auth
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Users
- `GET /api/users` - Get all users (admin only)
- `GET /api/users/:id` - Get user by ID (protected)
- `PUT /api/users/:id` - Update user (protected)
- `DELETE /api/users/:id` - Delete user (admin only)

## Default Routes

- `/` - Home page
- `/login` - Login page
- `/register` - Registration page
- `/dashboard` - Main dashboard (protected)
- `/student/*` - Student portal (student role only)
- `/admin/*` - Admin portal (admin role only)

## Technologies Used

**Backend:**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs

**Frontend:**
- React
- Vite
- React Router
- Axios
- Tailwind CSS

## Development

Both backend and frontend should be running simultaneously for full functionality.

Backend runs on port 5000, frontend on port 3000 with proxy configuration to backend API.



