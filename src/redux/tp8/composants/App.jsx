import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Route, Routes } from "react-router-dom";

import MNavbar from "./NavBar";
import Home from "./Home";
import List from "./List";
import Ajouter from "./Ajouter";
import { fetchStagiares } from "../features/ActionThunk";
import "./style.css";
import Modification from "./Modification";

const App = () => {
  const dispatch = useDispatch();

  const stagiaires = useSelector((state) => state.stagaire.List);

  const [search, setSearch] = useState("");

  useEffect(() => {
    dispatch(fetchStagiares());
  }, [dispatch]);
  const [filter, setFilter] = useState("all");
  const filteredList = stagiaires
    .filter((s) => s.nom.toLowerCase().includes(search.toLowerCase()))
    .filter((s) => filter === "all" || s.niveau === filter);

  console.log(stagiaires);
  console.log(filteredList);

  return (
    <>
      <MNavbar onSearch={(x) => setSearch(x)} />
      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/liste"
          element={
            <>
              <h1 className="text-center my-3">Tous les stagaire</h1>
              <div className="radio">
                <input
                  type="radio"
                  name="t"
                  value="all"
                  checked={filter === "all"}
                  onChange={(e) => setFilter(e.target.value)}
                />
                <span>ALL</span>
                <input
                  type="radio"
                  name="t"
                  value="ts"
                  checked={filter === "ts"}
                  onChange={(e) => setFilter(e.target.value)}
                />
                <span>Technicien spécialisé</span>
                <input
                  type="radio"
                  name="t"
                  value="t"
                  checked={filter === "t"}
                  onChange={(e) => setFilter(e.target.value)}
                />
                <span>Technicien</span>
              </div>
              <div className="d-flex flex-wrap justify-content-center">
                <List list={filteredList} />
              </div>
            </>
          }
        />

        <Route path="/ajouter" element={<Ajouter />} />
        <Route path="/modifier/:id" element={<Modification />} />
      </Routes>
    </>
  );
};

export default App;
