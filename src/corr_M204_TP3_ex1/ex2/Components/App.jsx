import Header from "../Header.jsx";
import Liste from "./Liste";
import { listeEtudiants } from "../Nouveau dossier/data.jsx";

export default function App() {
  return (
    <>
      <Header titre="Liste des étudiants" couleur="brown"></Header>
      <Liste tabEtudiant={listeEtudiants}></Liste>
    </>
  );
}
