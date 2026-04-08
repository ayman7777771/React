import React from "react";
import { useSelector } from "react-redux";
import { useParams, Link } from "react-router-dom";

export default function DetailAnn() {
  const { id } = useParams();

  const annonces = useSelector((state) => state.ads.annonces);

  const a = annonces.find((item) => item.id === parseInt(id));

  if (!a) return <div>Annonce non trouvée</div>;

  return (
    <div>
      <h3>Détails de l'annonce</h3>
      <p>
        <b>Id de l'annonce :</b> {a.id}
      </p>
      <p>
        <b>Texte de l'annonce :</b> {a.texte}
      </p>
      <p>
        <b>N° de téléphone :</b> {a.tel}
      </p>
      <p>
        <b>Adresse de messagerie :</b> {a.email}
      </p>
      <p>
        <b>Ville :</b> {a.ville}
      </p>
      <p>
        <b>Code Postal :</b> {a.codepostal}
      </p>
      <p>
        <b>Montant :</b> {a.prix}
      </p>

      <div>
        <Link to={`/update/${a.id}`}>Modifier</Link> |
        <Link to={`/delete/${a.id}`}>Supprimer</Link> |
        <Link to="/admin">Retourner à la liste des annonces</Link>|
      </div>
    </div>
  );
}
