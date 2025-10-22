import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API = "https://mysocial-backend-6.onrender.com/api";

export default function Feed({ token }) {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    async function fetchPosts() {
      try {
        const res = await axios.get(`${API}/posts/feed`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setPosts(res.data);
      } catch (err) {
        console.error("❌ Error obteniendo publicaciones:", err);
      }
    }

    fetchPosts();
  }, [token]);

  return (
    <div className="feed-container">
      <h2 className="feed-title">Últimas publicaciones</h2>

      {posts.length === 0 ? (
        <p className="no-posts">No hay publicaciones todavía</p>
      ) : (
        posts.map((p) => (
          <div key={p.id} className="post-card">
            <div className="post-header">
              <strong>@{p.username}</strong>
              <span className="post-date">
                {new Date(p.created_at).toLocaleString()}
              </span>
            </div>
            <p className="post-content">{p.content}</p>
          </div>
        ))
      )}
    </div>
  );
}
