import { useState } from "react";

export default function NewTache({ handleAjout }) {
  const [saisie, setSaisie] = useState("");
  function handleSubmit(e) {
    e.preventDefault();
    if (saisie) handleAjout(saisie);
    setSaisie("");
  }
  return (
    <div>
      <form action="" onSubmit={handleSubmit}>
        <div className="mb-3">
          <input
            type="text"
            placeholder="Ajouter une tache"
            value={saisie}
            onChange={(e) => setSaisie(e.target.value)}
          />
          <button type="submit" className="btn btn-primary">
            Ajouter
          </button>
        </div>
      </form>
    </div>
  );
}
