import { useState, useEffect } from 'react';
import { semesterAPI, subjectAPI, questionPaperAPI } from '../../services/api';

export default function AdminPapers() {
  const [papers, setPapers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [semesters, setSemesters] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [uploadForm, setUploadForm] = useState({
    title: '',
    semester: '',
    subject: '',
    year: '',
    file: null,
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetchPendingPapers();
    fetchSemesters();
    fetchSubjects();
  }, []);

  const fetchPendingPapers = async () => {
    try {
      const res = await questionPaperAPI.getPending();
      setPapers(res.data.data || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Error fetching papers');
    } finally {
      setLoading(false);
    }
  };

  const fetchSemesters = async () => {
    try {
      const res = await semesterAPI.getAll();
      setSemesters(res.data.data || []);
    } catch (err) {
      console.error('Error fetching semesters:', err);
    }
  };

  const fetchSubjects = async () => {
    try {
      const res = await subjectAPI.getAll();
      setSubjects(res.data.data || []);
    } catch (err) {
      console.error('Error fetching subjects:', err);
    }
  };

  // Filter subjects based on selected semester
  const filteredSubjects = uploadForm.semester
    ? subjects.filter(s => s.semester?._id === uploadForm.semester || s.semester === uploadForm.semester)
    : [];

  const handleFileChange = (e) => {
    setUploadForm({ ...uploadForm, file: e.target.files[0] });
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setUploading(true);

    if (!uploadForm.file) {
      setError('Please select a PDF file');
      setUploading(false);
      return;
    }

    if (!uploadForm.semester || !uploadForm.subject) {
      setError('Please select semester and subject');
      setUploading(false);
      return;
    }

    try {
      const formData = new FormData();
      formData.append('file', uploadForm.file);
      formData.append('title', uploadForm.title);
      formData.append('semester', uploadForm.semester);
      formData.append('subject', uploadForm.subject);
      formData.append('year', uploadForm.year);

      await questionPaperAPI.upload(formData);
      setSuccess('Question paper uploaded successfully!');
      setUploadForm({ title: '', semester: '', subject: '', year: '', file: null });
      fetchPendingPapers();
    } catch (err) {
      setError(err.response?.data?.message || 'Error uploading question paper');
    } finally {
      setUploading(false);
    }
  };

  const approvePaper = async (id) => {
    try {
      await questionPaperAPI.approve(id);
      setPapers(papers.filter(p => p._id !== id));
    } catch (err) {
      setError(err.response?.data?.message || 'Error approving paper');
    }
  };

  const rejectPaper = async (id) => {
    if (!window.confirm('Are you sure you want to reject this paper?')) return;
    
    try {
      await questionPaperAPI.reject(id);
      setPapers(papers.filter(p => p._id !== id));
    } catch (err) {
      setError(err.response?.data?.message || 'Error rejecting paper');
    }
  };

  if (loading) return <p className="text-gray-500">Loading...</p>;

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-bold">Manage Question Papers</h2>

      {/* Upload Form */}
      <div className="bg-white shadow rounded-lg p-6">
        <h3 className="text-lg font-semibold mb-4">Upload New Question Paper</h3>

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

        <form onSubmit={handleUpload} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Title
            </label>
            <input
              type="text"
              required
              value={uploadForm.title}
              onChange={(e) => setUploadForm({ ...uploadForm, title: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Semester
            </label>
            <select
              required
              value={uploadForm.semester}
              onChange={(e) => setUploadForm({ ...uploadForm, semester: e.target.value, subject: '' })}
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
              Subject
            </label>
            <select
              required
              value={uploadForm.subject}
              onChange={(e) => setUploadForm({ ...uploadForm, subject: e.target.value })}
              disabled={!uploadForm.semester}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:bg-gray-100"
            >
              <option value="">{uploadForm.semester ? 'Select Subject' : 'Select Semester first'}</option>
              {filteredSubjects.map((subj) => (
                <option key={subj._id} value={subj._id}>
                  {subj.name} ({subj.code})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Year (1-4)
            </label>
            <input
              type="number"
              required
              min="1"
              max="4"
              value={uploadForm.year}
              onChange={(e) => setUploadForm({ ...uploadForm, year: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              PDF File
            </label>
            <input
              type="file"
              required
              accept="application/pdf"
              onChange={handleFileChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <button
            type="submit"
            disabled={uploading}
            className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 disabled:opacity-50"
          >
            {uploading ? 'Uploading...' : 'Upload Question Paper'}
          </button>
        </form>
      </div>

      {/* Pending Papers */}
      <div className="bg-white shadow rounded-lg p-6">
        <h3 className="text-lg font-semibold mb-4">Pending Approvals</h3>

        {papers.length === 0 ? (
          <p className="text-gray-500">No pending uploads</p>
        ) : (
          <div className="space-y-3">
            {papers.map((p) => (
              <div key={p._id} className="border border-gray-200 rounded p-4 flex justify-between items-center">
                <div>
                  <p className="font-semibold">{p.title}</p>
                  {p.semester && (
                    <p className="text-sm text-gray-500">
                      Semester: {typeof p.semester === 'object' ? p.semester.name : 'N/A'} | 
                      Subject: {typeof p.subject === 'object' ? p.subject.name : 'N/A'} | 
                      Year: {p.year}
                    </p>
                  )}
                  {!p.semester && (
                    <p className="text-sm text-gray-500">Year: {p.year}</p>
                  )}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => rejectPaper(p._id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded"
                  >
                    Reject
                  </button>
                  <button
                    onClick={() => approvePaper(p._id)}
                    className="bg-green-500 hover:bg-green-600 text-white px-4 py-1 rounded"
                  >
                    Approve
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

