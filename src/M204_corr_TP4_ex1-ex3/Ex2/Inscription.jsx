import React, { useState } from "react";

export default function Inscription() {
  const [nom, setNom] = useState("");
  const [age, setAge] = useState("");
  const [sexe, setSexe] = useState("");
  const [pays, setPays] = useState("");
  const [interets, setInterets] = useState([]);
  const [resultat, setResultat] = useState(false);

  function gererRadio(e) {
    if (e.target.checked) setSexe(e.target.value);
  }
  function gererInterets(e) {
    if (e.target.checked) {
      //setInterets(interets.push(e.target.value));
      setInterets([...interets, e.target.value]);
    } else {
      setInterets(interets.filter((i) => i !== e.target.value));
    }
  }
  const handleSubmit = (e) => {
    e.preventDefault();
    setResultat(true);
  };

  function afficher() {
    const pronom = sexe === "Homme" ? "Il" : "Elle";

    return (
      <div>
        <strong>{nom} </strong>, âgé de <strong>{age}</strong> ans,
        {pronom} est de : <strong>{pays}</strong>
        {interets ? (
          <ul>
            Ses intérêts sont:
            {interets.map((interet, i) => (
              <li key={i}> {interet}</li>
            ))}
          </ul>
        ) : (
          <> {pronom} n'a pas d'intérêts</>
        )}
      </div>
    );
  }
  return (
    <div className="container ml-3">
      <fieldset>
        <legend>
          <strong>Inscription</strong>
        </legend>
        <form action="" onSubmit={handleSubmit}>
          <label>Nom et prenom :</label>
          <br />
          <input type="text" onChange={(e) => setNom(e.target.value)} />
          <br />
          <br />
          <label>Age :</label>
          <br />
          <input type="number" onChange={(e) => setAge(e.target.value)} />
          <br />
          <br />
          <label>Sexe</label>
          <br />
          <input
            type="radio"
            name="sexe"
            value="Homme"
            onChange={gererRadio}
          />{" "}
          Homme
          <input
            type="radio"
            name="sexe"
            value="Femme"
            onChange={gererRadio}
          />{" "}
          Femme
          <br />
          <br />
          <label>pays</label>
          <br />
          <select onChange={(e) => setPays(e.target.value)}>
            <option value="">--Choisir--</option>
            <option value="Maroc">Maroc</option>
            <option value="France">France</option>
            <option value="Espagne">Espagne</option>
          </select>
          <br />
          <br />
          <label>Intêrets :</label>
          <br />
          <input
            type="checkbox"
            value="Lecture"
            onChange={gererInterets}
          />{" "}
          Lecture
          <input type="checkbox" value="cinema" onChange={gererInterets} />{" "}
          cinema
          <input type="checkbox" value="Sports" onChange={gererInterets} />{" "}
          Sports
          <br />
          <br />
          <button type="submit">Afficher</button>
        </form>
      </fieldset>

      <div>{resultat && afficher()}</div>
    </div>
  );
}
