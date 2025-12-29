# Frontend - College PYQ Management System

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file (optional):
```env
VITE_API_URL=http://localhost:5000/api
```

3. Run the development server:
```bash
npm run dev
```

The app will run on `http://localhost:3000`

## Project Structure

```
src/
├── components/
│   ├── common/      # Reusable components
│   │   ├── Navbar.jsx
│   │   ├── Button.jsx
│   │   └── Input.jsx
│   ├── admin/       # Admin components
│   │   └── UserList.jsx
│   └── student/     # Student components
│       └── QuestionPaperList.jsx
├── pages/           # Page components
│   ├── Home.jsx
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── Dashboard.jsx
│   ├── admin/
│   │   └── AdminDashboard.jsx
│   └── student/
│       └── StudentDashboard.jsx
├── services/        # API services
│   └── api.js
├── hooks/           # Custom React hooks
│   └── useAuth.jsx.js
└── routes/          # Route protection
    ├── ProtectedRoute.jsx
    └── PublicRoute.jsx
```

## Build

```bash
npm run build
```

## Preview Production Build

```bash
npm run preview
```



