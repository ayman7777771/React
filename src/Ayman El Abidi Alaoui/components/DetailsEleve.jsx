import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";

export default function DetailsEleve() {
  const { id } = useParams();
  const liste = useSelector(s => s.eleve);
  const eleve = liste.find(e => e.id === parseInt(id));

  if (!eleve) return <div>Élève introuvable</div>;

  return (
    <>
      <div className="d-flex gap-3">
        <Link to="/">Retour</Link>
        <h4>{eleve.nom} - {eleve.classe}</h4>
        <Link
          to={`/eleve/${id}/ajouter-paiement`}
          className="btn btn-success"
        >
          Ajouter paiement
        </Link>
      </div>

      <p>Historique des paiements</p>

      <table className="table">
        <thead>
          <tr>
            <th>Mois</th>
            <th>Montant</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {eleve.paiements.map(p => (
            <tr key={p.id}>
              <td>{p.mois}</td>
              <td>{p.montant}</td>
              <td>{p.datePaiement || "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
