import axios from "axios";
import { useEffect, useState } from "react";
import Voiture from "./Voiture";
import { Table } from "react-bootstrap-icons";
const ListeVoitures = () => {
  const [voiture, setVoiture] = useState([]);
  useEffect(() => {
    axios
      .get("http://localhost:5000/voitures")
      .then((rep) => setVoiture(rep.data.voitures))
      .catch((err) => console.log(err));
  }, []);

  function Supprimer(id) {
    if (window.confirm("Voulez-vous vraiment supprimer cette voiture ?")) {
      setVoiture(voiture.filter((v) => v.id !== id));
    }
  }
  const AddVoiture = (nCar) => {
    setVoiture([...voiture, nCar]);
  };
  return (
    <>
      <div>
        <AjouterVoiture ondd={AddVoiture}></AjouterVoiture>
      </div>

      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Marque</th>
            <th>TypeCarburant</th>
            <th>Prix de location</th>
            <th>image</th>
            <th>opérations</th>
          </tr>
        </thead>
        <tbody>
          {voiture.map((v) => {
            return (
              <Voiture key={v.id} voiture={v} supprimer={Supprimer}></Voiture>
            );
          })}
        </tbody>
      </table>
    </>
  );
};
export default ListeVoitures;

// useEffect(() => {
//   async function fetch() {
//     try {
//       const rep = await axios.get("http://localhost:5000/voitures");
//       setVoiture(rep.data);
//     } catch (err) {
//       console.log(err);
//     }
//   }
//   fetch();
// }, []);
