import { useNavigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import Navbar from '../../components/common/Navbar';


const StudentDashboard = () => {
  const { user, logout, loading } = useAuth();
  const navigate = useNavigate();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }
  

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar user={user} onLogout={handleLogout} />

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Student Dashboard</h1>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <div
              onClick={() => navigate('papers')}
              className="bg-white rounded-lg shadow p-6 cursor-pointer hover:ring-2 hover:ring-indigo-500 transition"
            >
              <h2 className="text-xl font-semibold mb-2">Question Papers</h2>
              <p className="text-gray-600">Browse and download previous year question papers</p>
            </div>
          </div>

          {/* 🔥 Student child pages will load here */}
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default StudentDashboard;
