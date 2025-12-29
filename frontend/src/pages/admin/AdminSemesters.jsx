import { useState, useEffect } from 'react';
import { semesterAPI } from '../../services/api';

export default function AdminSemesters() {
  const [semesters, setSemesters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    number: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchSemesters();
  }, []);

  const fetchSemesters = async () => {
    try {
      const res = await semesterAPI.getAll();
      setSemesters(res.data.data || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Error fetching semesters');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      await semesterAPI.create({
        name: formData.name,
        number: parseInt(formData.number),
      });
      setSuccess('Semester created successfully!');
      setFormData({ name: '', number: '' });
      fetchSemesters();
    } catch (err) {
      setError(err.response?.data?.message || 'Error creating semester');
    }
  };

  if (loading) return <p className="text-gray-500">Loading semesters...</p>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Manage Semesters</h2>

      {/* Create Semester Form */}
      <div className="bg-white shadow rounded-lg p-6 mb-6">
        <h3 className="text-lg font-semibold mb-4">Create New Semester</h3>
        
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}
        
        {success && (
          <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded mb-4">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Semester Name
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g., 1st Semester"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Semester Number (1-8)
            </label>
            <input
              type="number"
              required
              min="1"
              max="8"
              value={formData.number}
              onChange={(e) => setFormData({ ...formData, number: e.target.value })}
              placeholder="e.g., 1"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <button
            type="submit"
            className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
          >
            Create Semester
          </button>
        </form>
      </div>

      {/* List Semesters */}
      <div className="bg-white shadow rounded-lg p-6">
        <h3 className="text-lg font-semibold mb-4">All Semesters</h3>
        
        {semesters.length === 0 ? (
          <p className="text-gray-500">No semesters created yet.</p>
        ) : (
          <div className="space-y-2">
            {semesters.map((semester) => (
              <div
                key={semester._id}
                className="border border-gray-200 rounded p-3 flex justify-between items-center"
              >
                <div>
                  <p className="font-semibold">{semester.name}</p>
                  <p className="text-sm text-gray-500">Number: {semester.number}</p>
                </div>
                <span className={`px-3 py-1 rounded text-sm ${
                  semester.isActive 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-gray-100 text-gray-800'
                }`}>
                  {semester.isActive ? 'Active' : 'Inactive'}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
