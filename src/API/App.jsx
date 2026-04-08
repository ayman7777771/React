import axios from "axios";
import { useEffect, useState } from "react";

export default function App() {
  const [ob, setOb] = useState([]);

  useEffect(() => {
    axios("https://jsonplaceholder.typicode.com/posts")
      .then((response) => {
        setOb(response.data);
        console.log(response.data);
      })
      .catch((error) => console.error("Erreur:", error));
  }, []);

  return (
    <div className="container">
      <h1 className="text-danger">Liste des posts</h1>
      {ob.map((post) => (
        <div key={post.id}>
          <h2 className="text-primary">{post.title}</h2>
          <p>{post.body}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}
