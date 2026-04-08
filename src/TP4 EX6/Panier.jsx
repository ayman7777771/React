import ElementPanier from "./ElementPanier";
const Panier = ({ l_produit, SupprimerDuPanier }) => {
  if (l_produit.length === 0) return null;
  let total = l_produit.reduce((t, p) => t + p.produit.prix * p.quantite, 0);
  return (
    <>
      <h4 className="fst-italic">Total du panier: {total} DH</h4>
      {l_produit.map((l) => (
        <div className="py-2">
          <ElementPanier
            key={l.produit.référence}
            produit={l.produit}
            quantite={l.quantite}
            SupprimerDuPanier={SupprimerDuPanier}
          ></ElementPanier>
        </div>
      ))}
    </>
  );
};
export default Panier;
