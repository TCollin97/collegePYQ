import { Routes, Route } from 'react-router-dom';
import { ProtectedRoute } from './routes/ProtectedRoute';
import { PublicRoute } from './routes/PublicRoute';

import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Home from './pages/Home';

import StudentDashboard from './pages/student/StudentDashboard';
import StudentPapers from './pages/StudentPapers';

import AdminDashboard from './pages/admin/AdminDashboard';
import AdminPapers from './pages/admin/AdminPapers';
import AdminSemesters from './pages/admin/AdminSemesters';
import AdminSubjects from './pages/admin/AdminSubjects';
import AdminUsers from "./pages/AdminUsers";

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Routes>

        {/* Public */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
        <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />

        {/* Common */}
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />

        {/* Student */}
        <Route path="/student/*" element={
          <ProtectedRoute requiredRole="student">
            <StudentDashboard />
          </ProtectedRoute>
        }>
          <Route path="papers" element={<StudentPapers />} />
        </Route>

        {/* Admin */}
        <Route path="/admin/*" element={
          <ProtectedRoute requiredRole="admin">
            <AdminDashboard />
          </ProtectedRoute>
        }>
          <Route path="semesters" element={<AdminSemesters />} />
          <Route path="subjects" element={<AdminSubjects />} />
          <Route path="papers" element={<AdminPapers />} />
          <Route path="manage-users" element={<AdminUsers />} />
        </Route>

      </Routes>
    </div>
  );
}

export default App;
