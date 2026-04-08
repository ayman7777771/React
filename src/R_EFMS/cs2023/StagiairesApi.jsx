import axios from "axios";
import { useEffect, useState } from "react";

export default function StagiairesApi() {
  const [resul, setResul] = useState();
  useEffect(() => {
    axios
      .get("http://www.ofppt.ma/api/stagiaires")
      .then((res) => {
        setResul(res.data);
      })
      .catch((err) => console.log(err));
  }, []);
  return (
    <div>
      <h2>Liste des Stagiaires (API)</h2>
      <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nom</th>
            <th>Prenom</th>
            <th>Filiere</th>
          </tr>
        </thead>
        <tbody>
          {resul.map((st, index) => (
            <tr key={index}>
              <td>{st.id}</td>
              <td>{st.nom}</td>
              <td>{st.prenom}</td>
              <td>{st.filiere}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
