import React from "react";
import { Link } from "react-router-dom";

const Menu = () => {
  return (
    <div>
      <div>
        <h1>Espace Membre</h1>
        <p>Bienvenue! pour passer une</p>
        <ul>
          <li>
            <Link to={"/connexion"}>Connexion</Link>
          </li>
          <li>
            <Link to={"/inscription"}>Inscription</Link>
          </li>
        </ul>
      </div>
      <div>
        <h1>Nos annonces</h1>
        <p>Consulter toutes nos annonces et passer vos annonces en ligne</p>
        <ul>
          <li>
            <Link to={"/annonces"}>Consulter nos annonces</Link>
          </li>
          <li>
            <Link to={"/addann"}>Diffuser une annonce</Link>
          </li>
          <li>
            <Link to={"/adminanns"}>Administrer les annonces</Link>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Menu;
