import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createStagaire } from "../features/ActionThunk";
import { useNavigate } from "react-router-dom";

export default function Ajouter() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const loading = useSelector((state) => state.stagaire.loading);

  const [stagaire, setStagaire] = useState({
    nom: "",
    email: "",
    telephone: "",
    niveau: "",
  });

  function hundlChange(e) {
    setStagaire({ ...stagaire, [e.target.name]: e.target.value });
  }

  function hundlSub(e) {
    e.preventDefault();
    dispatch(createStagaire(stagaire));
    navigate("/liste");
  }

  if (loading) {
    return (
      <h2 className="text-center my-5">
        Loading... <br />
        <img src="/r.gif" alt="" />
      </h2>
    );
  }

  return (
    <div className="container mt-5">
      <div className="card shadow mx-auto" style={{ maxWidth: "75%" }}>
        <div className="card-body w-75 mx-auto">
          <h3 className="card-title mb-4 text-center">
            Ajouter un nouveau Stagiaire
          </h3>

          <form onSubmit={hundlSub}>
            <div className="mb-3">
              <label className="form-label">Nom complet</label>
              <input
                type="text"
                name="nom"
                className="form-control"
                value={stagaire.nom}
                onChange={hundlChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                name="email"
                className="form-control"
                value={stagaire.email}
                onChange={hundlChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Téléphone</label>
              <input
                type="text"
                name="telephone"
                className="form-control"
                value={stagaire.telephone}
                onChange={hundlChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label d-block">Niveau</label>

              <div className="form-check">
                <input
                  className="form-check-input"
                  type="radio"
                  name="niveau"
                  value="ts"
                  checked={stagaire.niveau === "ts"}
                  onChange={hundlChange}
                  required
                />
                <label className="form-check-label">
                  Technicien spécialisé
                </label>
              </div>

              <div className="form-check">
                <input
                  className="form-check-input"
                  type="radio"
                  name="niveau"
                  value="t"
                  checked={stagaire.niveau === "t"}
                  onChange={hundlChange}
                  required
                />
                <label className="form-check-label">Technicien</label>
              </div>
            </div>

            <div className="d-grid">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
              >
                {loading ? "Ajout en cours..." : "Ajouter"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
