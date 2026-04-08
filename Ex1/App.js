import "./App.css";
import Galerie from "./Galerie";
import { images, listeCategories } from "./data";

export default function App() {
  return (
    <div className="container">
      <h2>Galerie d'images</h2>
      <Galerie listeImages={images} listeCat={listeCategories}></Galerie>
    </div>
  );
}
