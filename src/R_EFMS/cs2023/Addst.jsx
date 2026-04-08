import { useState } from "react";
import { ajouter } from "./slice";
import { useDispatch } from "react-redux";
export default function Addst() {
    const disp=useDispatch();
  const [st, setSt] = useState({
    img: "",
    nom: "",
    prenom: "",
    filier: "",
  });
  function hundlSubmit(e){
    e.preventDefault();
    if(!st.nom ||!st.prenom || !st.filier || !st.img){
        alert("tout les son obligatoir");
        return;
    }
    disp(ajouter(st));
  }
  return (
    <>
      <form onSubmit={hundlSubmit}>
        <input
          type="text"
          onChange={(e) => setSt({ ...st, img: e.target.value })}
        />
        <input
          type="text"
          onChange={(e) => setSt({ ...st, nom: e.target.value })}
        />
        <input
          type="text"
          onChange={(e) => setSt({ ...st, prenom: e.target.value })}
        />
        <input
          type="text"
          onChange={(e) => setSt({ ...st, filier: e.target.value })}
        />
        <input
          type="submit"
          value="Ajouter"
        />
      </form>
    </>
  );
}
