import "./listSt.css";
import { useSelector } from "react-redux";
import St from "./st";
import { Link } from "react-bootstrap-icons";

const list = useSelector((st) => st.listStore.list);
export default function ListSt() {
  return (
    <>
      <div>
        {list.map((e, i) => (
          <Link to={`/details/${e.nom}`}>
            <St st={e} key={i} onClick></St>
          </Link>
        ))}
      </div>
    </>
  );
}
