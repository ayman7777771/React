import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { supprimerEleve } from "../store/eleveSlice";

const ListeEleves = () => {
  const [filter, setFilter] = useState("");
  const dispatch = useDispatch();
  const list = useSelector(s => s.eleve);
  const filtered = list.filter(l => l.nom.toLowerCase().includes(filter.toLowerCase()));

  return (
    <div>
      <input
        type="text"
        placeholder="Recherche par nom"
        onChange={(e) => setFilter(e.target.value)}
        value={filter}
      />
      <table className="table">
        <thead>
          <tr>
            <th></th>
            <th>Matricule</th>
            <th>Nom</th>
            <th>Classe</th>
            <th>Paiements</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map(e => (
            <tr key={e.id}>
              <td
                className="text-danger"
                onClick={() => {
                  if (window.confirm(`Confirmer la suppression de ${e.nom}?`)) {
                    dispatch(supprimerEleve(e.id));
                  }
                }}
              >
                X
              </td>
              <td>{e.matricule}</td>
              <td>{e.nom}</td>
              <td>{e.classe}</td>
              <td>{e.paiements.length} paiement(s)</td>
              <td>
                <Link to={`/eleve/${e.id}`}>Gérer paiements</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ListeEleves;
