import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
export default function Details() {
  const { nom } = useParams();
  const list = useSelector((st) => st.listStore.list);
  const st = list.find((n) => n.nom == nom);
  return (
    <div>
      <div>
        <img src={st.image} alt="" />
        <div>
          <ul>
            <li>nom: {st.nom}</li>
            <li>prenom: {st.prenom}</li>
            <li> filiere: {st.filiere}</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
