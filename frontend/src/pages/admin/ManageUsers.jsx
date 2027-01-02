
import React, { useEffect, useState } from "react";
import api from "../../services/api";

function ManageUsers() {

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const getUsers = async () => {
      try {
        const response = await api("/admin/users");
        setUsers(response.data.data || []);
      } catch (error) {
        setError(error.response?.data?.message || "Unable to load users.");
      } finally {
        setLoading(false);
      }
    };

    getUsers();
  }, []);

  const deleteUser = async (id) => {

    if (!window.confirm("Delete this user?")) return;

    try {
      await api(`/admin/users/${id}`, {
        method: "DELETE"
      });

      setUsers((current) => current.filter((user) => user._id !== id));

    } catch (error) {
      setError(error.response?.data?.message || "Unable to delete user.");
    }
  };

  const toggleStatus = async (user) => {
    const status = user.status === "active" ? "inactive" : "active";
    try {
      await api(`/admin/users/${user._id}/status`, {
        method: "PUT",
        data: { status }
      });
      setUsers((current) => current.map((item) => item._id === user._id ? { ...item, status } : item));
    } catch (error) {
      alert(error.response?.data?.message || "Unable to update user status");
    }
  };

  return (
    <div>

      <h1>Manage Users</h1>
      {error && <p role="alert">{error}</p>}

      {loading ? <p>Loading users...</p> : users.length === 0 ? <p>No users found.</p> : (
        <div className="table-container">
          <table>
            <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>{users.map((user) => (
              <tr key={user._id}>
                <td>{user.name}</td><td>{user.email}</td><td>{user.role}</td><td>{user.status}</td>
                <td>
                  {user.role !== "admin" && <>
                    <button type="button" onClick={() => toggleStatus(user)}>{user.status === "active" ? "Deactivate" : "Activate"}</button>
                    <button type="button" onClick={() => deleteUser(user._id)}>Delete</button>
                  </>}
                </td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      )}

    </div>
  );
}

export default ManageUsers;
