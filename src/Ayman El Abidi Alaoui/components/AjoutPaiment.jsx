import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { ajouterPaiement } from "../store/eleveSlice";

export default function AjoutPaiement() {
  const { id } = useParams();
  const liste = useSelector(s => s.eleve);
  const eleve = liste.find(e => e.id === parseInt(id));

  const [mois, setMois] = useState('');
  const [montant, setMontant] = useState('');
  const dispatch = useDispatch();

  function handleSubmit(e) {
    e.preventDefault();
    if (mois && montant) {
      dispatch(ajouterPaiement({
        id: eleve.id,
        mois: mois,
        montant: parseFloat(montant),
      }));
      setMois('');
      setMontant('');
    }
  }

  if (!eleve) return <div>Élève introuvable</div>;

  return (
    <>
      <h2>Ajouter un Paiement</h2>
      <div>Pour {eleve.nom} - {eleve.matricule}</div>
      <hr />
      <form onSubmit={handleSubmit}>
        <label>Mois concerné</label><br />
        <input type="text" value={mois} onChange={e => setMois(e.target.value)} /><br />
        <label>Montant (DH)</label><br />
        <input type="number" value={montant} onChange={e => setMontant(e.target.value)} /><br />
        <div>
          <Link to="/">Annuler</Link>
          <button type="submit">Ajouter le paiement</button>
        </div>
      </form>
    </>
  );
}
