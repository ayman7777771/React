import { useState } from "react";

export default function AjouterFilm({Ajouter}) {
  const [titre, setTitre] = useState("");
  const [realisateur, setRéalisateur] = useState("");
  const [annee, setAnnée] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!titre || !realisateur || !annee) {
      alert("tout les champ sont obligatoir");
      return;
    }
    const nov_f = {
      id: Date.now(),
      titre,
      realisateur,
      annee: parseInt(année),
    };
    Ajouter(nov_f);
    setTitre("");
    setRéalisateur("");
    setAnnée("");
  };
  return (
    <>
      <h1>Ajouter un Nouveau Film</h1>
      <form onSubmit={handleSubmit}>
        titre: <br />
        <input
          type="text"
          className="w-100 form-control"
          value={titre}
          onChange={(e) => setTitre(e.target.value)}
        />
        <br />
        Réalisateur: <br />
        <input
          type="text"
          className="w-100 form-control"
          value={realisateur}
          onChange={(e) => setRéalisateur(e.target.value)}
        />
        <br />
        Année: <br />
        <input
          type="number"
          className="w-100 form-control"
          value={annee}
          onChange={(e) => setAnnée(e.target.value)}
        />
        <br />
        <input type="submit" value="Ajouter" className="w-100 btn btn-primary"/>
      </form>
    </>
  );
}
