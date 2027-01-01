
import React, { useEffect, useState } from "react";
import api from "../../services/api";

function ManageUsers() {

  const [users, setUsers] = useState([]);

  useEffect(() => {
    const getUsers = async () => {
      try {
        const data = await api("/admin/users");
        setUsers(data.users || []);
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

  return (
    <div>

      <h1>Manage Users</h1>

      {users.map((user) => (
        <div key={user._id}>

          <h3>{user.name}</h3>

          <p>{user.email}</p>

          <p>Role: {user.role}</p>

          <button onClick={() => deleteUser(user._id)}>
            Delete User
          </button>

        </div>
      ))}

    </div>
  );
}

export default ManageUsers;
