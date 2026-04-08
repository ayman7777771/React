import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addAnnonce } from "./adsSlice";

export default function DiffuserAnn() {
  const dispatch = useDispatch();
  const regions = useSelector((state) => state.ads.regions);
  const categories = useSelector((state) => state.ads.categories);
  const annonces = useSelector((state) => state.ads.annonces);

  const [formData, setFormData] = useState({
    id:annonces.length,
    texte: "",
    tel: "",
    email: "",
    prix: "",
    ville: "",
    codepostal: "",
    regid: "",
    catid: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch(addAnnonce(formData));
    alert("Annonce ajoutée avec succès !");
  };

  return (
    <fieldset>
      <legend>Diffuser une nouvelle annonce</legend>
      <form onSubmit={handleSubmit}>
        <label>Texte :</label> <br />
        <textarea
          onChange={(e) => setFormData({ ...formData, texte: e.target.value })}
          required
        />
        <br />
        <label>Catégorie :</label>
        <select
          onChange={(e) =>
            setFormData({ ...formData, catid: Number(e.target.value) })
          }
        >
          <option value="">Choisir</option>
          {categories.map((c) => (
            <option key={c.catid} value={c.catid}>
              {c.catnom}
            </option>
          ))}
        </select>
        <label> Région :</label>
        <select
          onChange={(e) =>
            setFormData({ ...formData, regid: Number(e.target.value) })
          }
        >
          <option value="">Choisir</option>
          {regions.map((r) => (
            <option key={r.regid} value={r.regid}>
              {r.regnom}
            </option>
          ))}
        </select>{" "}
        <br />
        <label>Prix :</label>
        <input
          type="text"
          onChange={(e) => setFormData({ ...formData, prix: e.target.value })}
        />
        <label> Téléphone :</label>
        <input
          type="text"
          onChange={(e) => setFormData({ ...formData, tel: e.target.value })}
        />{" "}
        <br />
        <label>Ville :</label>
        <input
          type="text"
          onChange={(e) => setFormData({ ...formData, ville: e.target.value })}
        />
        <label> Code Postal :</label>
        <input
          type="number"
          onChange={(e) =>
            setFormData({ ...formData, codepostal: Number(e.target.value) })
          }
        />{" "}
        <br />
        <label>Email :</label>
        <input
          type="email"
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          required
        />{" "}
        <br />
        <button type="submit">Valider votre annonce</button>
      </form>
    </fieldset>
  );
}