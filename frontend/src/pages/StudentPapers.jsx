import { useEffect, useState } from "react";
import { semesterAPI, subjectAPI, questionPaperAPI } from "../services/api.js";

export default function StudentPapers() {
  const [papers, setPapers] = useState([]);
  const [semesters, setSemesters] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    semester: '',
    subject: '',
    year: '',
  });

  useEffect(() => {
    fetchSemesters();
    fetchPapers();
  }, []);

  useEffect(() => {
    if (filters.semester) {
      fetchSubjectsBySemester(filters.semester);
    } else {
      setSubjects([]);
    }
  }, [filters.semester]);

  useEffect(() => {
    fetchPapers();
  }, [filters]);

  const fetchSemesters = async () => {
    try {
      const res = await semesterAPI.getAll();
      setSemesters(res.data.data || []);
    } catch (err) {
      console.error('Error fetching semesters:', err);
    }
  };

  const fetchSubjectsBySemester = async (semesterId) => {
    try {
      const res = await subjectAPI.getBySemester(semesterId);
      setSubjects(res.data.data || []);
    } catch (err) {
      console.error('Error fetching subjects:', err);
      setSubjects([]);
    }
  };

  const fetchPapers = async () => {
    setLoading(true);
    try {
      const params = {};
      if (filters.semester) params.semester = filters.semester;
      if (filters.subject) params.subject = filters.subject;
      if (filters.year) params.year = filters.year;

      const res = await questionPaperAPI.getApproved(params);
      setPapers(res.data.data || []);
    } catch (err) {
      console.error('Error fetching papers:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key, value) => {
    if (key === 'semester') {
      setFilters({ semester: value, subject: '', year: filters.year });
    } else {
      setFilters({ ...filters, [key]: value });
    }
  };

  const handleDownload = async (paper) => {
    try {
      const res = await questionPaperAPI.download(paper._id);
      // Open download link
      window.open(paper.fileUrl, '_blank');
    } catch (err) {
      console.error('Error downloading:', err);
      // Still allow download even if API call fails
      window.open(paper.fileUrl, '_blank');
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Available Question Papers</h2>

      {/* Filters */}
      <div className="bg-white shadow rounded-lg p-6 mb-6">
        <h3 className="text-lg font-semibold mb-4">Filter Papers</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Semester
            </label>
            <select
              value={filters.semester}
              onChange={(e) => handleFilterChange('semester', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="">All Semesters</option>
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
              value={filters.subject}
              onChange={(e) => handleFilterChange('subject', e.target.value)}
              disabled={!filters.semester}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:bg-gray-100"
            >
              <option value="">All Subjects</option>
              {subjects.map((subj) => (
                <option key={subj._id} value={subj._id}>
                  {subj.name} ({subj.code})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Year
            </label>
            <select
              value={filters.year}
              onChange={(e) => handleFilterChange('year', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="">All Years</option>
              <option value="1">Year 1</option>
              <option value="2">Year 2</option>
              <option value="3">Year 3</option>
              <option value="4">Year 4</option>
            </select>
          </div>
        </div>
      </div>

      {/* Papers List */}
      {loading ? (
        <p className="text-gray-500">Loading papers...</p>
      ) : papers.length === 0 ? (
        <div className="bg-white shadow rounded-lg p-6">
          <p className="text-gray-500">No papers found. Try adjusting your filters.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {papers.map((p) => (
            <div key={p._id} className="bg-white shadow rounded-lg p-4 flex justify-between items-center">
              <div>
                <p className="font-semibold text-lg">{p.title}</p>
                <div className="mt-2 text-sm text-gray-600 space-y-1">
                  {p.semester && typeof p.semester === 'object' && (
                    <p>Semester: {p.semester.name} (Semester {p.semester.number})</p>
                  )}
                  {p.subject && typeof p.subject === 'object' && (
                    <p>Subject: {p.subject.name} ({p.subject.code})</p>
                  )}
                  <p>Year: {p.year}</p>
                  <p>Downloads: {p.downloadCount || 0}</p>
                </div>
              </div>
              <button
                onClick={() => handleDownload(p)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-md transition"
              >
                Download
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
