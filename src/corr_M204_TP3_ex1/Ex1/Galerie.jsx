import { useState } from "react";

export default function Galerie({ listeImages, listeCat }) {
  const [selectedCategory, setSelectedCategory] = useState("toutes");

  //   const filtredImages = listeImages.filter();
  return (
    <div className="container">
      {console.log(selectedCategory)}
      <div className="m-3 btn">
        {
          <button
            style={{
              border: selectedCategory === "toutes" ? "2px solid blue" : "none",
            }}
            onClick={() => setSelectedCategory("toutes")}
          >
            Toutes
          </button>
          /* <button onClick={() => setSelectedCategory("Nature")}>Nature</button>
        <button onClick={() => setSelectedCategory("Animaux")}>Animaux</button>
        <button onClick={() => setSelectedCategory("Villes")}>Villes</button> */
        }
        {listeCat.map((cat) => (
          <button
            style={{
              border: selectedCategory === cat ? "2px solid blue" : "none",
            }}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="d-flex flex-wrap gap-3 cc">
        {listeImages
          .filter((element) =>
            selectedCategory === "toutes"
              ? true
              : element.category === selectedCategory
          )
          .map((element) => (
            <div key={element.id} className="boite">
              <img src={element.url} alt={element.title} />
              <p>{element.title}</p>
            </div>
          ))}
      </div>
    </div>
  );
}

import { useState } from "react";
import { produits } from "./data";
import Entete from "./Entete";
import ListeProduits from "./ListeProduits";

export default function App() {
  const [filtre, setFiltre] = useState("tous");
  const [search, setSearch] = useState("");
  const [searchTerm, setSearchTerm] = useState(""); // القيمة اللي غادي تتفلتر بها بعد الضغط على الزر

  // المنتجات بعد فلترة حسب الزر + البحث
  const produitsAffiches = produits.filter(p =>
    (filtre === "tous" ? true :
     filtre === "disponibles" ? p.dispo :
     !p.dispo) &&
    p.nom.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <Entete titre="Liste des Produits" />

      {/* أزرار الفلترة */}
      <div>
        <button onClick={() => setFiltre("tous")}>Tous</button>
        <button onClick={() => setFiltre("disponibles")}>Disponibles</button>
        <button onClick={() => setFiltre("rupture")}>En rupture</button>
      </div>

      {/* البحث على الاسم مع زر */}
      <div style={{ marginTop: "10px" }}>
        <input
          type="text"
          placeholder="Rechercher un produit..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button onClick={() => setSearchTerm(search)}>Chercher</button>
      </div>

      {/* عرض المنتجات */}
      <ListeProduits produits={produitsAffiches} />
    </div>
  );
}
