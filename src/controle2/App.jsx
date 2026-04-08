import axios from "axios";
import { useEffect, useState } from "react";
import { Route, Routes, Link } from "react-router-dom";
import AjouterFilm from "./AjouterFilm";
import ListFilm from "./ListFilm";

const App = () => {
  const [listfilm, setListfilm] = useState([]);
  function ajouter(nov_f) {
    setListfilm([...listfilm, nov_f]);
  }
  async function getfilm(params) {
    try {
      const donnés = await axios.get(
        "http://jsonplaceholder.typicode.com/films"
      );
      setListfilm((list) => [...list, ...donnés.data]);
    } catch (error) {
      console.error("error: ", error);
    }
  }
  useEffect(() => {
    getfilm();
  }, []);
  return (
    <>
      <h1>Gestion des films</h1>
      <nav>
        <Link to="/">Liste des films</Link>{'  '}
        <Link to="/add">Ajouter un film</Link>
      </nav>
      <Routes>
        <Route path="/" element={<ListFilm list_film={listfilm} />} />
        <Route path="/add" element={<AjouterFilm Ajouter={ajouter} />} />
      </Routes>
    </>
  );
};
export default App;
