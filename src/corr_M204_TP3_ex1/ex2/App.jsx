import Header from "./Header";
import Header2 from "./Header_class";

export default function App() {
  return (
    <>
      <Header titre="Bonjour tout le monde" couleur="green"></Header>
      <Header titre="titre2" couleur="red"></Header>
      <Header titre="titre3 " couleur="blue"></Header>
      <Header2 titre="Autre titre " couleur="brown"></Header2>
    </>
  );
}
