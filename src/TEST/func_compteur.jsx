import React, { useState } from "react";
export default function Compteur() {
  var [compteur, setcomteur] = useState(0);
  function increment() {
    setcomteur(compteur++);
  }
  function decrement() {
    setcomteur(compteur--);
  }
  return (
  <div className="dd">
    <h2>compteur: {compteur}</h2>
    <div className="d">
      <button onClick={() => increment()} className="btn">increment</button>
      <button onClick={() => decrement()}>decrement</button>
    </div>
  </div>
);
}

