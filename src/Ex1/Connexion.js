import { useState } from "react";

import { users } from "./data";

export default function Connexion() {
  const [identifiant, setIdentifiant] = useState("");
  const [motPasse, setMotPasse] = useState("");
  const [erreur, setErreur] = useState("");
  const [userFound, setUserFound] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();

    const recherche = users.find((u) => u.identifiant === identifiant);
    
    if (recherche) {
      //   console.log(recherche);
      if (recherche.pass !== motPasse) {
        setErreur("mp");
      } else {
        setErreur(""); // id et mot passe sont correcte
        setUserFound(recherche);
      }
    } else {
      setErreur("id");
    }
  }
  return (
    <div className="container w-50 mx-auto mt-3">
      {userFound ? (
        <div className="text-center">
          <h1>Bienvenue</h1>
          <p>Bonjour {userFound.identifiant}</p>
        </div>
      ) : (
        <div>
          <h2>Connexion</h2>
          <form action="" className="" onSubmit={handleSubmit}>
            <div className="mb-2">
              <label htmlFor="id" className="form-label">
                Identifiant:
              </label>
              <input
                type="text"
                id="id"
                className="form-control"
                onChange={(e) => setIdentifiant(e.target.value)}
              />
              {erreur === "id" ? (
                <p style={{ color: "red" }}>Votre identifiant est incorrect!</p>
              ) : (
                ""
              )}
            </div>
            <div className="mb-2">
              <label htmlFor="mp" className="form-label">
                Mot de passe:
              </label>
              <input
                type="password"
                id="mp"
                className="form-control"
                onChange={(e) => setMotPasse(e.target.value)}
              />
              {erreur === "mp" ? (
                <p style={{ color: "red" }}>
                  Votre mot de passe est incorrect!
                </p>
              ) : (
                ""
              )}
            </div>
            <button className="btn btn-primary">Se connecter</button>
          </form>
        </div>
      )}
    </div>
  );
}
