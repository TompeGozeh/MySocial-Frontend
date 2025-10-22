import React, { useState } from "react";
import "./App.css";

const API = "https://mysocial-backend-6.onrender.com/api";

export default function PostComposer({ token, user }) {
  const [newPost, setNewPost] = useState("");
  const [loading, setLoading] = useState(false);

  async function handlePost() {
    if (!newPost.trim()) {
      alert("Escribe algo antes de publicar");
      return;
    }

    if (!token) {
      alert("Debes iniciar sesión para publicar");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch(`${API}/posts`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`, // ✅ token obligatorio
        },
        body: JSON.stringify({ content: newPost }), // ✅ el user_id lo toma del token
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message || "Error al publicar");

      setNewPost("");
      alert("✅ Publicación creada con éxito");
    } catch (err) {
      console.error("❌ Error al publicar:", err);
      alert("Error al publicar: " + err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="composer">
      <textarea
        placeholder={`¿Qué estás pensando, ${user?.display_name || "usuario"}?`}
        value={newPost}
        onChange={(e) => setNewPost(e.target.value)}
        disabled={loading}
      />
      <button onClick={handlePost} disabled={loading}>
        {loading ? "Publicando..." : "Publicar"}
      </button>
    </div>
  );
}
