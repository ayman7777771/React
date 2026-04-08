import { useState } from "react";

export default function AjouterVoiture({ondd}) {
  const [voiture, setVoiture] = useState({
    id: "",
    Marque: "",
    TypeCarburant: "",
    PrixLocation: "",
    image: "",
  });
  const handlechange = (e) => {
    setVoiture({ ...voiture, [e.target.name]: e.target.value });
  };
  const handleSub = (e) => {
    e.preventDefault();
    setVoiture({ id: '', Marque: '', TypeCarburant: '', PrixLocation: '', image: '' });
    console.log("Form submitted");
  };

  return (
    <>
      <form onSubmit={handleSub}>
        <h1>Gestion des voiture de location</h1>
        <input
          type="text"
          placeholder="ID"
          className="form-control"
          name="id"
          onChange={handlechange}
        />
        <input
          type="text"
          placeholder="Marque"
          className="form-control"
          name="Marque"
          onChange={handlechange}
        />
        <input
          type="text"
          placeholder="Type de carburant"
          className="form-control"
          name="TypeCarburant"
          onChange={handlechange}
        />
        <input
          type="text"
          placeholder="prix de location"
          className="form-control"
          name="PrixLocation"
          onChange={handlechange}
        />
        <input
          type="text"
          placeholder="Image URL"
          className="form-control"
          name="image"
          onChange={handlechange}
        />
        <input type="submit" className="form-control" />
      </form>
    </>
  );
}
