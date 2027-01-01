
import React, { useEffect, useState } from "react";
import api from "../../services/api";

function Comments() {
  const [comments, setComments] = useState([]);
  const [promptId, setPromptId] = useState("");
  const [commentText, setCommentText] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Get comments
  const fetchComments = async () => {
    if (!promptId.trim()) {
      setMessage("Please enter Prompt ID");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      const data = await api(`/comments/${promptId}`);

      setComments(data.comments || []);
    } catch (error) {
      setMessage(error.message || "Unable to load comments");
    } finally {
      setLoading(false);
    }
  };

  // Add comment
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!promptId.trim() || !commentText.trim()) {
      setMessage("Please enter Prompt ID and Comment");
      return;
    }

    try {
      setMessage("");

      await api(`/comments/${promptId}`, {
        method: "POST",
        body: JSON.stringify({
          comment: commentText
        })
      });

      setCommentText("");
      setMessage("Comment added successfully!");

      fetchComments();
    } catch (error) {
      setMessage(error.message || "Unable to add comment");
    }
  };

  return (
    <div className="comments-page">

      <h1>My Comments</h1>
      <p>View and add comments on prompts.</p>

      <div>
        <label>Prompt ID</label>

        <input
          type="text"
          placeholder="Enter Prompt ID"
          value={promptId}
          onChange={(e) => setPromptId(e.target.value)}
        />

        <button onClick={fetchComments}>
          View Comments
        </button>
      </div>

      <hr />

      <h2>Add Comment</h2>

      <form onSubmit={handleSubmit}>
        <textarea
          placeholder="Write your comment..."
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
        />

        <button type="submit">
          Submit Comment
        </button>
      </form>

      {message && <p>{message}</p>}

      <h2>Comments List</h2>

      {loading ? (
        <p>Loading comments...</p>
      ) : comments.length > 0 ? (
        comments.map((item) => (
          <div key={item._id}>
            <h3>{item.user?.name || "User"}</h3>
            <p>{item.comment}</p>
          </div>
        ))
      ) : (
        <p>No comments found.</p>
      )}

    </div>
  );
}

export default Comments;
