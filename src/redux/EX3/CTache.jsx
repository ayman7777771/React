import { useDispatch } from "react-redux";
import { supprimer } from "./tachesSlice";

function CTache({ id, nom }) {
  const dispatch = useDispatch();

  return (
    <li>
      {nom}
      <button onClick={() => dispatch(supprimer(id))}>
        Supprimer
      </button>
    </li>
  );
}

export default CTache;
