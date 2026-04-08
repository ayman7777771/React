import { useSelector } from "react-redux";
import CTache from "./Ctache";

function ListTaches() {
  const taches = useSelector((state) => state.listTaches);


  return (
    <ul>
      {taches.map((t) => (
        <CTache key={t.id} id={t.id} nom={t.nom} />
      ))}
    </ul>
  );
}

export default ListTaches;
