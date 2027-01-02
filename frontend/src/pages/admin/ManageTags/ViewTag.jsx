
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../../services/api";

function ViewTags() {
  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    let active = true;
    api.get("/tags")
      .then((response) => { if (active) setTags(response.data.data || []); })
      .catch((error) => { if (active) setMessage(error.response?.data?.message || "Unable to load tags."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this tag?"
    );

    if (!confirmDelete) return;

    try {
      await api(`/tags/${id}`, {
        method: "DELETE"
      });

      setTags(tags.filter((tag) => tag._id !== id));
      setMessage("Tag deleted successfully!");

    } catch (error) {
      setMessage(error.message || "Unable to delete tag");
    }
  };

  if (loading) {
    return <p>Loading tags...</p>;
  }

  return (
    <div>
      <h1>View All Tags</h1>

      <Link to="/admin/tags/add">
        Add New Tag
      </Link>

      {message && <p>{message}</p>}

      {tags.length === 0 ? (
        <p>No tags found.</p>
      ) : (
        <div className="table-container"><table>
          <thead>
            <tr>
              <th>No.</th>
              <th>Tag Name</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {tags.map((tag, index) => (
              <tr key={tag._id}>
                <td>{index + 1}</td>
                <td>{tag.tagName}</td>
                <td>{tag.description || "No description"}</td>

                <td>
                  <Link to={`/admin/tags/edit/${tag._id}`}>
                    Edit
                  </Link>

                  {" | "}

                  <button
                    onClick={() => handleDelete(tag._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table></div>
      )}
    </div>
  );
}

export default ViewTags;
