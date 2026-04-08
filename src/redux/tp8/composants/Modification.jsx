import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { updateStagaire } from "../features/ActionThunk";
export default function Modification() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // جلب القائمة والـ loading من Redux
  const stagiaires = useSelector((state) => state.stagaire.List);
  const loading = useSelector((state) => state.stagaire.loading);

  // state محلي للفورم
  const [stagaire, setStagaire] = useState({
    nom: "",
    email: "",
    telephone: "00000000",
    niveau: "",
  });

  // pre-fill الفورم من Redux
  useEffect(() => {
    if (stagiaires.length > 0) {
      const stagaireFound = stagiaires.find((s) => s.id.toString() === id);
      if (stagaireFound) setStagaire(stagaireFound);
    }
  }, [stagiaires, id]);

  // handler للتغيير في الفورم
  function hundlChange(e) {
    setStagaire({ ...stagaire, [e.target.name]: e.target.value });
  }

  // handler للsubmit
  function hundlSub(e) {
    e.preventDefault();
    dispatch(updateStagaire(stagaire)).then(() => navigate("/liste"));
  }

  <p className="d-flex flex-column align-items-center text-center">
    <strong style={{ marginTop: "19px", marginTrim: "0px" }}>Loading...</strong>
    <img src="R.gif" alt="loading" className="w-25 mt-2" />
  </p>;
  // حالة ما لقيش stagaire
  if (!stagaire.nom && !stagaire.email) {
    return <h2 className="text-center my-5">Stagiaire non trouvé</h2>;
  }

  return (
    <div className="container mt-5">
      <div className="card shadow mx-auto" style={{ maxWidth: "75%" }}>
        <div className="card-body w-75 mx-auto">
          <h3 className="card-title mb-4 text-center">Modifier Stagiaire</h3>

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
              <button type="submit" className="btn btn-success">
                Modifier
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
