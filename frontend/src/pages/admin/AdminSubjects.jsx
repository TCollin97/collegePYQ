import { useState, useEffect } from 'react';
import { semesterAPI, subjectAPI } from '../../services/api';

export default function AdminSubjects() {
  const [subjects, setSubjects] = useState([]);
  const [semesters, setSemesters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    semester: '',
    department: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchSemesters();
    fetchSubjects();
  }, []);

  const fetchSemesters = async () => {
    try {
      const res = await semesterAPI.getAll();
      setSemesters(res.data.data || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Error fetching semesters');
    }
  };

  const fetchSubjects = async () => {
    try {
      const res = await subjectAPI.getAll();
      setSubjects(res.data.data || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Error fetching subjects');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!formData.semester) {
      setError('Please select a semester');
      return;
    }

    try {
      await subjectAPI.create({
        name: formData.name,
        code: formData.code.toUpperCase(),
        semester: formData.semester,
        department: formData.department,
      });
      setSuccess('Subject created successfully!');
      setFormData({ name: '', code: '', semester: '', department: '' });
      fetchSubjects();
    } catch (err) {
      setError(err.response?.data?.message || 'Error creating subject');
    }
  };

  if (loading) return <p className="text-gray-500">Loading subjects...</p>;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Manage Subjects</h2>

      {/* Create Subject Form */}
      <div className="bg-white shadow rounded-lg p-6 mb-6">
        <h3 className="text-lg font-semibold mb-4">Create New Subject</h3>
        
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
              Subject Name
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g., Data Structures"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Subject Code
            </label>
            <input
              type="text"
              required
              value={formData.code}
              onChange={(e) => setFormData({ ...formData, code: e.target.value })}
              placeholder="e.g., CS201"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Semester
            </label>
            <select
              required
              value={formData.semester}
              onChange={(e) => setFormData({ ...formData, semester: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="">Select Semester</option>
              {semesters.map((sem) => (
                <option key={sem._id} value={sem._id}>
                  {sem.name} (Semester {sem.number})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Department
            </label>
            <input
              type="text"
              required
              value={formData.department}
              onChange={(e) => setFormData({ ...formData, department: e.target.value })}
              placeholder="e.g., Computer Science"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <button
            type="submit"
            className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
          >
            Create Subject
          </button>
        </form>
      </div>

      {/* List Subjects */}
      <div className="bg-white shadow rounded-lg p-6">
        <h3 className="text-lg font-semibold mb-4">All Subjects</h3>
        
        {subjects.length === 0 ? (
          <p className="text-gray-500">No subjects created yet.</p>
        ) : (
          <div className="space-y-2">
            {subjects.map((subject) => (
              <div
                key={subject._id}
                className="border border-gray-200 rounded p-3"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-semibold">{subject.name}</p>
                    <p className="text-sm text-gray-500">
                      Code: {subject.code} | Department: {subject.department}
                    </p>
                    {subject.semester && (
                      <p className="text-sm text-gray-500">
                        Semester: {subject.semester.name} (Semester {subject.semester.number})
                      </p>
                    )}
                  </div>
                  <span className={`px-3 py-1 rounded text-sm ${
                    subject.isActive 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {subject.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

