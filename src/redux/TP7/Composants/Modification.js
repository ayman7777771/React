import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";

export default function Modification() {
  const { code } = useParams();
  const liste = useSelector((st) => st.tutoriel.liste);
  const tutoriel = liste.find((tuto) => tuto.code == code);
  function handleSubmit(e) {}
  function handleChange(e) {}
  return (
    <div className="container w-75 mx-auto">
      <h2>Modifier tutoriel</h2>
      {tutoriel ? (
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="code" className="form-label">
              Code
            </label>
            <input
              type="text"
              className="form-control"
              id="code"
              name="code"
              onChange={handleChange}
              defaultValue={tutoriel.code}
            />
          </div>
          <div className="mb-3">
            <label htmlFor="titre" className="form-label">
              Titre
            </label>
            <input
              type="text"
              className="form-control"
              id="titre"
              name="titre"
              defaultValue={tutoriel.titre}
              onChange={handleChange}
            />
          </div>
          <div className="mb-3">
            <label htmlFor="description" className="form-label">
              Description
            </label>
            <textarea
              name="description"
              id="description"
              className="form-control"
              onChange={handleChange}
              defaultValue={tutoriel.description}
            ></textarea>
          </div>
          <button type="submit" className="btn btn-primary">
            Ajouter
          </button>
        </form>
      ) : (
        <p>Aucun tutoriel n'est trouvé</p>
      )}
    </div>
  );
}
