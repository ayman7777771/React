import Produit from "./Produit";
import produits from "./Data";
import ElementPanier from "./ElementPanier";
import { useState } from "react";
import Panier from "./Panier";
export default function App() {
  const [list, setList] = useState([]);
  function ajouterAuPanier(produit, quantite) {
    const exist = list.find(
      (l) => l.produit.référence === produit.référence
    );
    if (exist) {
      setList(
        list.map((x) =>
          x.produit.référence === produit.référence
            ? { ...x, quantite: Number( x.quantite) + Number (quantite )}
            : x
        )
      );
    } else {
      setList([...list, { produit, quantite: quantite }]);
    }
  }
  function SupprimerDuPanier(produit) {
    setList(list.filter((x) => x.produit.référence !== produit.référence));
  }
  return (
    <>
      <div className="container-fluid ">
        <div className="row">
          <div className="col-10">
            <div className="row">
              <h2 className=" fst-italic">Listes des produits</h2>
              {produits.map((l) => (
                <div className="col-3 my-2">
                  <Produit
                    key={l.référence}
                    produit={l}
                    ajouterAuPanier={ajouterAuPanier}
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="col-2">
            <Panier l_produit={list} SupprimerDuPanier={SupprimerDuPanier} />
          </div>
        </div>
      </div>
      {/* <ElementPanier produit={produits[0]}/> */}
    </>
  );
}