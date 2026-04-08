import axios from "axios";
import { useEffect, useState } from "react";
import User from "./User";
import Post from "./Post";

export default function App() {
  const [liste, setListe] = useState([]);
  const [liste_posts, setListe_Posts] = useState([]);
  const getData = async () => {
    const users = await axios.get("https://jsonplaceholder.typicode.com/users");

    setListe(users.data);
  };

  useEffect(() => {
    getData();
  }, []);

  async function chargerPosts(user_id) {
    const posts = await axios.get(
      `https://jsonplaceholder.typicode.com/users/${user_id}/posts`
    );
    setListe_Posts(posts.data);
  }

  return (
    <div className="container">
      <h2>Liste des utilisateurs ({liste.length})</h2>
      <div className="w-75 mx-auto">
        {liste.length > 0 ? (
          liste.map((u) => (
            <div className="p-4 border border-black my-2" key={u.id}>
              <User utilisateur={u} chargerPosts={chargerPosts}></User>
              {liste_posts.length > 0 && u.id === liste_posts[0].userId && (
                <div className="p-2" style={{ backgroundColor: "lightgreen" }}>
                  <h6>Nombre de postes : {liste_posts.length}</h6>
                  {liste_posts.map((p) => (
                    <Post post={p} key={p.id}></Post>
                  ))}
                </div>
              )}
            </div>
          ))
        ) : (
          <img src="images/orange_circles.gif" alt="loading" />
        )}
      </div>
    </div>
  );
}
