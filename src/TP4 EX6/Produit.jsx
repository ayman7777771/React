import { useState } from "react";
import produits from "./Data";

const Produit = ({ produit, ajouterAuPanier }) => {
  const [quantite, setQuantite] = useState(1);
  return (
    <>
      <div className="card mx-auto bg-light shadow">
        <img
          src={produit.photo}
          className="card-img-top w-50 mx-auto py-2"
          style={{ objectFit: "contain", height: "150px" }}
        />
        <div className="card-body text-center">
          <div className="card-title fw-bold fs-5">{produit.désignation}</div>
          <div className="card-text">{produit.marque}</div>
          <div className="card-text fw-bold fs-5">{produit.prix} DH</div>
          <div className="">
            <input
              type="number"
              className="form-control w-25 mx-auto my-2 "
              value={quantite}
              onChange={(e) => setQuantite(e.target.value)}
              min={1}
            />
          </div>
          <div>
            <button
              className="btn btn-primary"
              onClick={() => ajouterAuPanier(produit, quantite)}
            >
              Ajouter au paniers
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
export default Produit;
