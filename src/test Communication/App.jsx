import { useState } from "react";
import ChercheBar from "./ChercherBar";
import ResultatList from "./ResultatList";
import { list } from "./data";
export default function App() {
  const [type, setType] = useState("");
  const [resultas, setResultas] = useState([]);
  function onChercheSubmitApp(type) {
    setType(type);
    setResultas(list.filter((item) => item.type.toUpperCase() == type));
  }
  return (
    <div className="App">
      <h1>Composant App</h1>
      <ChercheBar onChercheSubmit={onChercheSubmitApp} />
      <div>
        <p>
          le type:{" "}
          <span style={{ color: "rgba(63, 88, 54, 1)", fontWeight: "bold" }}>
            {" "}
            {type}
          </span>
        </p>
      </div>
      <ResultatList resultats={resultas} />
    </div>
  );
  4;
}
