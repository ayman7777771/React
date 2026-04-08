import { useState } from "react";
export default function Recherche({ chercher }) {
  const [terme, setTerme] = useState("");
  const hundleCherch = (e) => {
    e.preventDefault();
    chercher(terme);
  };
  return (
    <form onSubmit={hundleCherch} className="d-flex my-3 mx-auto gap-4 w-50">
      <input
        type="text"
        className="form-control"
        onChange={(e) => setTerme(e.target.value)}
      />
      <input type="submit" value="Rechercher" className="btn btn-primary"/>
    </form>
  );
}
