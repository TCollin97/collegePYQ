import { useEffect, useState } from "react";
import { userAPI } from "../services/api";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    userAPI.getUsers().then(res => setUsers(res.data));
  }, []);

  return (
    <div className="mt-6">
      <h2 className="text-xl font-semibold mb-4">System Users</h2>

      {users.map(u => (
        <div key={u._id} className="bg-white p-4 shadow rounded mb-3 flex justify-between">
          <div>
            <p className="font-semibold">{u.name}</p>
            <p className="text-sm text-gray-500">{u.email}</p>
            <p className="text-sm">Role: {u.role}</p>
          </div>
          <button className="bg-red-500 text-white px-3 rounded">Delete</button>
        </div>
      ))}
    </div>
  );
}
