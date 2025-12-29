# Backend - College PYQ Management System

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/college-pyq
JWT_SECRET=your_jwt_secret_key_here_change_in_production
JWT_EXPIRE=7d
NODE_ENV=development

# Cloudinary Configuration (for file uploads)
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

3. Start MongoDB service

4. Run the server:
```bash
npm run dev
```

The server will run on `http://localhost:5000`

## Project Structure

```
src/
├── config/          # Configuration files
│   ├── database.js  # MongoDB connection
│   ├── jwt.js       # JWT configuration
│   └── cloudinary.js # Cloudinary configuration
├── controllers/     # Route controllers
│   ├── auth.controller.js
│   ├── user.controller.js
│   ├── admin.controller.js
│   └── questionPaper.controller.js
├── middleware/      # Custom middleware
│   ├── auth.js      # JWT authentication
│   ├── role.js      # Role-based authorization
│   └── upload.js    # File upload middleware
├── models/          # Mongoose models
│   ├── User.js
│   ├── QuestionPaper.js
│   ├── Semester.model.js
│   └── Subject.model.js
├── routes/          # API routes
│   ├── auth.routes.js
│   ├── user.routes.js
│   ├── admin.routes.js
│   └── questionPaper.routes.js
├── services/        # Business logic
│   └── questionPaperService.js
└── utils/           # Utility functions
    ├── errorHandler.js
    └── validators.js
```

