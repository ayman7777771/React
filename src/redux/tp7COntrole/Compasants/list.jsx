import { useState } from "react";
import { Pen, Pencil, Trash2 } from "react-bootstrap-icons";
import { useSelector, useDispatch } from "react-redux";
import Recherche from "./Recherche";
import { Link, useLocation } from "react-router-dom";
import { supprimer } from "../TutoSlice";

export default function List() {
  const location = useLocation();
  const message = location.state?.message;
  const list = useSelector((state) => state.tuto.List);
  const dispatch = useDispatch();
  const [cherch, setCherch] = useState("");

  const filtered = list.filter(
    (t) =>
      t.titre.toLowerCase().includes(cherch.toLowerCase()) ||
      t.description.toLowerCase().includes(cherch.toLowerCase())
  );
  
  return (
    <div className="container text-center">
      <Recherche chercher={setCherch}></Recherche>
      {message && <p className="alert alert-success">{message}</p>}

      {filtered.length > 0 ? (
        <table className="table">
          <thead>
            <tr>
              <th>Code</th>
              <th>Titre</th>
              <th>Description</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((t) => (
              <tr key={t.code}>
                <td>{t.code}</td>
                <td>{t.titre}</td>
                <td>{t.description}</td>
                <td className="d-flex">
                  <Link to={`/tuto/${t.code}`} className="btn btn-success">
                    Modifier <Pencil></Pencil>
                  </Link>
                  <button
                    className="btn btn-danger mx-2"
                    onClick={() => {
                      if (
                        window.confirm(
                          `Voulez-vous supprimer le tutoriel : ${t.titre} ?`
                        )
                      )
                        dispatch(supprimer(t.code));
                    }}
                  >
                    Supprimer <Trash2></Trash2>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="alert alert-danger">Aucun tuto trouvé</p>
      )}
    </div>
  );
}
