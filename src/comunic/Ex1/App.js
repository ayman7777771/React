import ListPersonnel from "./ListePersonnel";
import { personnel } from "./data";
const App = () => {
 
  return (
    <div className="w-50 mx-auto mt-3">
      <h2 className="mb-3">Liste du personnel</h2>
      <ListPersonnel list={personnel} />
    </div>
  );
};
export default App;
