import { useSelector } from "react-redux";
import CTache from "./CTache";

function ListTaches() {
  const taches = useSelector((state) => state.taches.listTaches);

  return (
    <ul>
      {taches.map((t) => (
        <CTache key={t.id} id={t.id} nom={t.nom} />
      ))}
    </ul>
  );
}

export default ListTaches;
