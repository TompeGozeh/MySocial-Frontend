import React, { useState } from "react";
import "./components/App.css";
import Feed from "./components/Feed";

function App() {
  const [token, setToken] = useState("demo_token_123"); // si tienes autenticación, cámbialo por el real
  const [username, setUsername] = useState("prueba123");
  const [newPost, setNewPost] = useState("");
  const [posts, setPosts] = useState([]);

  const handlePost = async () => {
    if (!newPost.trim()) return;
    const now = new Date();
    const newEntry = {
      id: Date.now(),
      username,
      content: newPost,
      created_at: now.toISOString(),
    };
    setPosts([newEntry, ...posts]);
    setNewPost("");
  };

  return (
    <div className="app-container">
      <aside className="sidebar">
        <h2>MiniTw</h2>
        <nav>
          <ul>
            <li>🏠 Inicio</li>
            <li>🔔 Notificaciones</li>
            <li>💬 Mensajes</li>
            <li>👤 Perfil</li>
          </ul>
        </nav>
        <button className="logout-btn">Cerrar sesión</button>
      </aside>

      <main className="main-content">
        <section className="composer-section">
          <h3>
            <strong>MySocial · Publicaciones</strong>
          </h3>
          <textarea
            placeholder={`¿Qué estás pensando, ${username}?`}
            value={newPost}
            onChange={(e) => setNewPost(e.target.value)}
          />
          <button onClick={handlePost}>Publicar</button>
        </section>

        <section className="feed-section">
          <Feed token={token} />
        </section>
      </main>

      <aside className="trends">
        <input
          type="text"
          placeholder="Buscar en MiniTw..."
          className="search-box"
        />
        <h4>Tendencias</h4>
        <ul>
          <li>#React</li>
          <li>#NodeJS</li>
          <li>#Programación</li>
          <li>#OpenSource</li>
          <li>#TechNews</li>
        </ul>
      </aside>
    </div>
  );
}

export default App;