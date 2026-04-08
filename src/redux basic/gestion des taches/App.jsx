import NewTache from "./NewTache";
import ListTaches from "./listTaches";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Gestion des tâches</h1>
      <NewTache />
      <ListTaches />
    </div>
  );
}

export default App;
