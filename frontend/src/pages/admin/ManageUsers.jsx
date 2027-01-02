
import React, { useEffect, useState } from "react";
import api from "../../services/api";

function ManageUsers() {

  const [users, setUsers] = useState([]);

  useEffect(() => {
    const getUsers = async () => {
      try {
        const response = await api("/admin/users");
        setUsers(response.data.data || []);
      } catch (error) {
        alert(error.message);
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

      setUsers(users.filter((user) => user._id !== id));

    } catch (error) {
      alert(error.message);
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

      {users.map((user) => (
        <div key={user._id}>

          <h3>{user.name}</h3>

          <p>{user.email}</p>

          <p>Role: {user.role}</p>
          <p>Status: {user.status}</p>
          <button type="button" onClick={() => toggleStatus(user)}>
            {user.status === "active" ? "Deactivate" : "Activate"}
          </button>

          <button onClick={() => deleteUser(user._id)}>
            Delete User
          </button>

        </div>
      ))}

    </div>
  );
}

export default ManageUsers;
