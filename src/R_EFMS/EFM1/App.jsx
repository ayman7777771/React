import { useState } from "react";

const App = () => {
  const [form, setForm] = useState({ Taille: "", Génre: "homme", Poids: "" });
  const imgSrc = form.Génre === "homme" ? "src/homme.png " : "src/femme.png";
  const [error, setError] = useState("");
  function hundlSub(e) {
    e.preventDefault();
    if (Number(form.Taille) < 150) {
      setError("Error, La taille doit être supérieure à 150");
      return;
    }
    if (isNaN(form.Taille) || !Number.isInteger(Number(form.Taille))) {
      setError("La taille doit être un nombre entier valide !");
      return;
    }

    form.Génre === "homme"
      ? setForm({ ...form, Poids: Number(form.Taille) - 100 })
      : setForm({ ...form, Poids: Number(form.Taille) - 104 });
  }
  return (
    <>
      <form className="p-4 border rounded" onSubmit={hundlSub}>
        <div className="mb-3">
          <label className="form-label">Taille en CM:</label>
          <input
            type="text"
            className="form-control"
            onChange={(e) => {
              setForm({ ...form, Taille: e.target.value });
            }}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Génre:</label>
          <select
            className="form-select"
            onChange={(e) => setForm({ ...form, Génre: e.target.value })}
          >
            <option value="homme">Homme</option>
            <option value="femme">Femme</option>
          </select>
          <img src={imgSrc} alt="" />
        </div>

        <div className="mb-3">
          <label className="form-label">Poids idéal:</label>
          <input
            type="text"
            value={error ? error : 'Poids idéal est: ' + form.Poids + ' KG'}
            className="form-control my-4"
            readOnly
          />
          <input
            type="submit"
            value="Calculer"
            readOnly
            className="btn btn-outline-primary w-100"
          />
        </div>
      </form>
    </>
  );
};
export default App;
