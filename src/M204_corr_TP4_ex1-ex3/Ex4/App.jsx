import { useState } from "react";
import NewTache from "./NewTache";
import ListeTaches from "./ListeTaches";

export default function App() {
  const [liste, setListe] = useState([]);

  function handleAjoutApp(texte) {
    const nouvelleTache = {
      id: Date.now(),
      description: texte,
      terminee: false,
    };
    setListe([...liste, nouvelleTache]);
  }
  function handleModifApp(etat, id) {
    setListe(
      liste.map((t) => {
        if (t.id == id) t.terminee = etat;
        return t;
      })
    );
  }
  function handleSuppApp(tache) {
    if (
      window.confirm(
        "Voulez vous supprimer la tâche " + tache.description + " ? "
      )
    )
      setListe(liste.filter((t) => t.id !== tache.id));
  }
  return (
    <div className="w-50 mx-auto m-2">
      {console.log(liste)}
      <h2>Gestion des tâches</h2>
      <NewTache handleAjout={handleAjoutApp}></NewTache>
      <ListeTaches
        listeT={liste}
        handleModif={handleModifApp}
        handleSupp={handleSuppApp}
      ></ListeTaches>
    </div>
  );
}
