import { useState } from "react";

export default function Recherche({ chercher }) {
  const [terme, setTerme] = useState();
  function handleSubmit(e) {
    e.preventDefault();
    chercher(terme);
  }
  return (
    <div>
      <form action="" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Chercher un tutoriel"
          onChange={(e) => setTerme(e.target.value)}
        />
      </form>
    </div>
  );
}
