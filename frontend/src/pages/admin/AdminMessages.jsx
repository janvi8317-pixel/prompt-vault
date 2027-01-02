import React, { useEffect, useState } from "react";
import api from "../../services/api";

function AdminMessages() {
  const [messages, setMessages] = useState([]);
  const [reply, setReply] = useState({});
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState("");

  const load = async () => {
    try {
      const response = await api("/contacts");
      setMessages(response.data.data || []);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load messages.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    api.get("/contacts")
      .then((response) => { if (active) setMessages(response.data.data || []); })
      .catch((err) => { if (active) setError(err.response?.data?.message || "Unable to load messages."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const sendReply = async (id) => {
    setError("");
    setSuccess("");
    setSavingId(id);
    try {
      await api(`/contacts/${id}/reply`, { method: "PUT", data: { reply: reply[id] || "" } });
      await load();
      setSuccess("Reply saved.");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save reply.");
    } finally {
      setSavingId("");
    }
  };

  const updateStatus = async (id, status) => {
    setError("");
    setSuccess("");
    setSavingId(id);
    try {
      await api(`/contacts/${id}/status`, { method: "PUT", data: { status } });
      setMessages((current) => current.map((item) => item._id === id ? { ...item, status } : item));
      setSuccess("Message status updated.");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update message status.");
    } finally {
      setSavingId("");
    }
  };

  return (
    <section>
      <h1>Contact Messages</h1>
      {error && <p role="alert">{error}</p>}
      {success && <p className="form-success" role="status">{success}</p>}
      {loading ? <p>Loading messages...</p> : messages.length === 0 ? <p>No messages found.</p> : messages.map((item) => (
        <article key={item._id}>
          <h2>{item.subject}</h2>
          <p>{item.name} · {item.email}</p>
          <p>{item.message}</p>
          <p>Status: {item.status}</p>
          <label htmlFor={`contact-status-${item._id}`}>Update status</label>
          <select id={`contact-status-${item._id}`} value={item.status.toLowerCase()} disabled={savingId === item._id} onChange={(event) => updateStatus(item._id, event.target.value)}>
            <option value="pending">Pending</option>
            <option value="replied">Replied</option>
            <option value="closed">Closed</option>
          </select>
          <textarea aria-label={`Reply to ${item.name}`} value={reply[item._id] ?? item.reply ?? ""} onChange={(event) => setReply({ ...reply, [item._id]: event.target.value })} />
          <button type="button" disabled={savingId === item._id} onClick={() => sendReply(item._id)}>{savingId === item._id ? "Saving..." : "Save reply"}</button>
        </article>
      ))}
    </section>
  );
}

export default AdminMessages;
