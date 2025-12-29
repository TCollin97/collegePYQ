import { useEffect, useState } from "react";
import api from "../services/api.js";

export default function AdminPapers() {
  const [papers, setPapers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/question-papers/pending")
    .then(res => setPapers(res.data.data || []))
    .finally(() => setLoading(false));
  }, []);

  const approvePaper = async (id) => {
    await api.put(`/question-papers/approve/${id}`);
    setPapers(papers.filter(p => p._id !== id));
  };

  if (loading) return <p>Loading pending uploads...</p>;

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Pending Uploads</h2>

      {papers.length === 0 && (
        <p className="text-gray-500">No pending uploads</p>
      )}

      {papers.map(p => (
        <div key={p._id} className="bg-white shadow p-4 rounded mb-3 flex justify-between">
          <div>
            <p className="font-semibold">{p.title}</p>
            <p className="text-sm text-gray-500">Year: {p.year}</p>
          </div>
          <button
            onClick={() => approvePaper(p._id)}
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-1 rounded"
          >
            Approve
          </button>
        </div>
      ))}
    </div>
  );
}
