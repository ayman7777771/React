import store from "../store";
import { Provider } from "react-redux";
import { Link, Route, Routes } from "react-router-dom";
import List from "./list";
import Modification from "./Modification";
import Ajout from "./Ajout";

export default function App() {
  return (
    <>
        <nav className="navbar navbar-dark bg-black text-light">
          <div className="d-flex mx-3">
            <Link className="navbar-brand" to="/">
              E-learning
            </Link>
            <Link className="nav-link mx-3 my-auto" to="/">
              Accueil
            </Link>
            <Link className="nav-link my-auto" to="/add">
              Nouveau tutorial
            </Link>
          </div>
        </nav>
        <Routes>
          <Route path="/" element={<List></List>}></Route>
          <Route path="/add" element={<Ajout/>}></Route>
          <Route path="/tuto/:code" element={<Modification></Modification>}></Route>
        </Routes>
    </>
  );
}
