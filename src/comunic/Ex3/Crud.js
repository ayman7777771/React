import { useState } from "react";

const Crud = () => {
  const [description, setDescription] = useState("");
  const [liste, setListe] = useState([]);

  function handelSubmit(e) {
    e.preventDefault();
    const nouvelleTache = {
      id: Date.now(),
      description: description,
      terminée: false,
    };

    if (description !== "") setListe([...liste, nouvelleTache]);

    setDescription("");
  }

  function terminerTache(e, id) {
    // setListe(liste.map((tache) => {
    //   if (tache.id === id) tache.terminée = e.target.checked;
    //   return tache;
    // }));

    const nv = [...liste]; //copie de la liste originale
    const tache = nv.find((tache) => tache.id === id);
    if (tache) tache.terminée = e.target.checked;
    setListe(nv); //on a écrasé la liste originale
  }
  function supprimerTache(id) {
    setListe(liste.filter((tache) => tache.id !== id));
  }
  function EffacerTerminées() {
    setListe(liste.filter((tache) => !tache.terminée));
  }
  const nbreTachesNonTerminées = liste.filter(
    (tache) => !tache.terminée
  ).length;
  return (
    <>
      <div className="Box">
        <p>Nombre de tâches non terminées : {nbreTachesNonTerminées}</p>
        <button onClick={EffacerTerminées}>
          Effacer toutes les tâches terminées
        </button>
        <form action="" onSubmit={handelSubmit}>
          <div className="">
            <input
              type="text"
              placeholder="Ajouter une tache"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
            <button type="submit">Ajouter</button>
          </div>
        </form>
        <div className="mt-3">
          <ul>
            {liste.map((tache) => (
              <li key={tache.id}>
                <input
                  type="checkbox"
                  value={tache.id}
                  id="tache"
                  checked={tache.terminée}
                  onChange={(e) => terminerTache(e, tache.id)}
                />
                <label
                  htmlFor="tache"
                  style={{ marginLeft: "8px", marginRight: "8px" }}
                >
                  {tache.description}
                </label>
                <button onClick={() => supprimerTache(tache.id)}>
                  Supprimer
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
};
export default Crud;
