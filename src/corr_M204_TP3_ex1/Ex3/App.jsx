import Info from "./Info";
import "./App.css";
import ListeDr from "./ListeDr";
import { employes, projets, types, Taches } from "./data";
import Tableau from "./Tableau";

const App = () => {
  return (
    <div className="container">
      <Info nom="MHAMDI HASSAN" code="AE2565"></Info>
      <div style={{ display: "flex" }}>
        <ListeDr texte="Type" elements={types}></ListeDr>
        <ListeDr texte="Employé" elements={employes}></ListeDr>
        <ListeDr texte="Projet" elements={projets}></ListeDr>
      </div>
      <Tableau listeTaches={Taches}></Tableau>
    </div>
  );
};

export default App;
