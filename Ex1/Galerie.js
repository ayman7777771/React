import { useState } from "react";

export default function Galerie({ listeImages, listeCat }) {
  const [selectedCategory, setSelectedCategory] = useState("toutes");

  //   const filtredImages = listeImages.filter();
  return (
    <div className="container">
      {console.log(selectedCategory)}
      <div className="m-3">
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
      <div className="d-flex flex-wrap gap-3">
        {listeImages
          //   .filter((element) => {
          //     if (selectedCategory === "toutes") return true;
          //     return element.category === selectedCategory;
          //   })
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
