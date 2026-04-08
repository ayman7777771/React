import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { ajouter } from "../TutoSlice";

export default function Ajout() {
    const dispatch = useDispatch();
    const navigate =useNavigate();
  const [tuto, setTuto] = useState({
    code: "",
    titre: "",
    description: "",
  });
  function hundlChange(e){
    setTuto({...tuto,[e.target.name]:e.target.value})
  }
    function hundlSubmit(e){
        e.preventDefault();
        if(tuto.code && tuto.titre && tuto.description && !isNaN(tuto.code)){
        
        dispatch(ajouter(tuto));
        navigate("/" ,{state:{message:"Ajout réussie !"}});
      }
    }
  return (
    <div className="container w-75 mx-auto">
      <h2>Nouveau Tutoriel</h2>
      <form onSubmit={hundlSubmit}>
        <label>Code</label>
        <input
          type="text"
          className="form-control"
          name="code"
          onChange={hundlChange}
        />

        <label>Titre</label>
        <input
          type="text"
          className="form-control"
          name="titre"
          value={tuto.titre}
          onChange={hundlChange}
        />
        <label>Description</label>
        <input
          type="text"
          className="form-control"
          value={tuto.description}
          name="description"
          onChange={hundlChange}
        />
        <button type="submit" className="btn btn-primary">
          Enregistrer
        </button>
      </form>
    </div>
  );
}
