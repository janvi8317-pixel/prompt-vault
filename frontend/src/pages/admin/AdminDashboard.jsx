import React, { useEffect, useState } from "react";
import api from "../../services/api";

const emptyStats = {
  totalUsers: 0,
  totalPrompts: 0,
  totalCategories: 0,
  totalTags: 0,
  pendingContacts: 0,
};

function AdminDashboard() {
  const [stats, setStats] = useState(emptyStats);
  const [error, setError] = useState("");

  useEffect(() => {
    api("/admin/dashboard")
      .then((response) => setStats(response.data.data || emptyStats))
      .catch((err) => setError(err.response?.data?.message || "Unable to load dashboard."));
  }, []);

  return (
    <section>
      <h1>Admin Dashboard</h1>
      {error && <p role="alert">{error}</p>}
      <div className="stat-grid">
        {[
          ["Users", stats.totalUsers],
          ["Prompts", stats.totalPrompts],
          ["Categories", stats.totalCategories],
          ["Tags", stats.totalTags],
          ["Pending messages", stats.pendingContacts],
        ].map(([label, value]) => (
          <article className="stat-card" key={label}><span>{label}</span><strong>{value}</strong></article>
        ))}
      </div>
    </section>
  );
}

export default AdminDashboard;
