import React, { useEffect, useState } from "react";
import api from "../../services/api";

function AdminMessages() {
  const [messages, setMessages] = useState([]);
  const [reply, setReply] = useState({});
  const [error, setError] = useState("");

  const load = async () => {
    try {
      const response = await api("/contacts");
      setMessages(response.data.data || []);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load messages.");
    }
  };

  useEffect(() => { load(); }, []);

  const sendReply = async (id) => {
    try {
      await api(`/contacts/${id}/reply`, { method: "PUT", data: { reply: reply[id] || "" } });
      await load();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save reply.");
    }
  };

  return (
    <section>
      <h1>Contact Messages</h1>
      {error && <p role="alert">{error}</p>}
      {messages.length === 0 ? <p>No messages found.</p> : messages.map((item) => (
        <article key={item._id}>
          <h2>{item.subject}</h2>
          <p>{item.name} · {item.email}</p>
          <p>{item.message}</p>
          <p>Status: {item.status}</p>
          <textarea aria-label={`Reply to ${item.name}`} value={reply[item._id] ?? item.reply ?? ""} onChange={(event) => setReply({ ...reply, [item._id]: event.target.value })} />
          <button type="button" onClick={() => sendReply(item._id)}>Save reply</button>
        </article>
      ))}
    </section>
  );
}

export default AdminMessages;
