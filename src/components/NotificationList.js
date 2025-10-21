import React, { useEffect, useState } from "react";
const API = "http://localhost:4000/api";

export default function NotificationList({ token }) {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    if (!token) return;
    fetch(`${API}/notifications`, {
      headers: { Authorization: "Bearer " + token },
    })
      .then((r) => r.json())
      .then(setNotes);
  }, [token]);

  if (!token) return null;

  return (
    <div className="notifications">
      <h3>Notificaciones</h3>
      {notes.map((n) => (
        <div key={n.id} className={`note ${n.seen ? "" : "new"}`}>
          <p>{n.type} — {n.payload}</p>
          <span>{new Date(n.created_at).toLocaleString()}</span>
        </div>
      ))}
    </div>
  );
}
