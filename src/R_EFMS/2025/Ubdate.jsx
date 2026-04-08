import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import { updateAnnonce } from "./adsSlice";

export default function UpdateAnn() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const annonces = useSelector((state) => state.ads.annonces);
  const currentAnn = annonces.find((a) => a.id === parseInt(id));

  const [formData, setFormData] = useState(currentAnn);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(updateAnnonce(formData));
    navigate(`/details/${id}`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Id de l'annonce : {id}</h3>
      <label>Texte de l'annonce :</label>
      <input
        type="text"
        value={formData.texte}
        onChange={(e) => setFormData({ ...formData, texte: e.target.value })}
      />

      <label>N° de téléphone :</label>
      <input
        type="text"
        value={formData.tel}
        onChange={(e) => setFormData({ ...formData, tel: e.target.value })}
      />

      <label>Ville :</label>
      <input
        type="text"
        value={formData.ville}
        onChange={(e) => setFormData({ ...formData, ville: e.target.value })}
      />

      <button type="submit">Mettre à jour</button>
      <button type="button" onClick={() => navigate(-1)}>
        Annuler
      </button>
    </form>
  );
}
