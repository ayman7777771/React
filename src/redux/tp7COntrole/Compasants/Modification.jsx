import { useParams,useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import { modifier } from "../TutoSlice";

export default function Modification() {
    const {code}=useParams();
    const dispatch=useDispatch();
    const navigate =useNavigate();
    const Liste=useSelector((state)=>state.tuto.List);
    const tuto=Liste.find(t=>t.code==code);
    const [editTuto,setEditTuto]=useState(tuto);
    const hundlSubmit=(e)=>{
        e.preventDefault();
        if(!editTuto.titre || !editTuto.description){
            alert("Veuillez remplir tous les champs");
            return;
        }
        dispatch(modifier(editTuto));
        navigate("/",{state:{message:"Modification réussie !"}});
    }
    return(
        <div className="container w-75 mx-auto">
            <h2>Mise àjour du Tutoriel {code}</h2>
            {editTuto?(
                <form onSubmit={hundlSubmit}>
                    <label >Titre</label>
                    <input type="text"
                    className="form-control"
                    value={editTuto.titre}
                    onChange={(e)=>setEditTuto({...editTuto,titre:e.target.value})}
                    />
                    <label >Description</label>
                    <input type="text" 
                    className="form-control"
                    value={editTuto.description}
                    onChange={(e)=>setEditTuto({...editTuto,description:e.target.value})}
                    />
                    <button type="submit" className="btn btn-primary">Enregistrer</button>

                </form>
            ):(<p className="alert alert-danger">Tutoriel introuvable</p>)}
        </div>
    )
}