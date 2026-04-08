import { useDispatch } from "react-redux";
import { useState } from "react";
import { ajouter } from "./tachesSlice";

function NewTache() {
  const [nom, setNom] = useState("");
  const dispatch = useDispatch();

  const add = () => {
    if (!nom.trim()) return;
    dispatch(ajouter(nom));
    setNom("");
  };

  return (
    <div>
      <input 
        type="text"
        placeholder="Nouvelle tâche"
        value={nom}
        onChange={(e) => setNom(e.target.value)}
      />
      <button onClick={add}>Ajouter</button>
    </div>
  );
}

export default NewTache;
