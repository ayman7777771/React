export default function ElementPanier({
  produit,
  SupprimerDuPanier,
  quantite,
}) {
  return (
    <div className="card mx-auto shadow-lg">
      <img
        src={produit.photo}
        className="card-img-top w-50 mx-auto py-2"
        style={{ objectFit: "contain", height: "150px" }}
      />
      <div className="card-body text-center">
        <div className="card-title fw-bold fs-5">
          {produit.désignation + ` (${quantite})`}
        </div>
        <div className="card-text fw-bold fs-5">{produit.prix} DH</div>
        <div>
          <button
            className="btn btn-warning"
            onClick={() => SupprimerDuPanier(produit)}
          >
            X
          </button>
        </div>
      </div>
    </div>
  );
}
