import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { deleteStagaire } from "../features/ActionThunk";
import ExModal from "./Modal";

const List = ({ list }) => {
  const load = useSelector((state) => state.stagaire.loading);
  const dispatch = useDispatch();

  const [show, setShow] = useState(false);
  const [selectedStagiaire, setSelectedStagiaire] = useState(null);

  const handleShow = (stagiaire) => {
    setSelectedStagiaire(stagiaire);
    setShow(true);
  };

  const handleClose = () => {
    setShow(false);
    setSelectedStagiaire(null);
  };

  function handleDelete(id) {
    dispatch(deleteStagaire(id));
  }

  if (load)
    return (
<p
  className="d-flex flex-column align-items-center text-center"
>
  <strong style={{marginTop:'19px', marginTrim:'0px'}}>Loading...</strong> 
  <img src="R.gif" alt="loading" className="w-25 mt-2" />
</p>

    );
  if (!list || list.length === 0)
    return (
      <h3 className="alert alert-warning text-center mt-3 w-75" role="alert">
        Aucun stagiaire trouvé
      </h3>
    );

  return (
    <>
      {list.map((l) => (
        <div key={l.id}>
          <div
            className="card m-3 p-3 text-center"
            style={{ width: "24rem", margin: "7px" }}
          >
            <h3 className="card-title">{l.nom}</h3>
            <div className="card-body">
              <div className="card-text">
                <strong>Email: </strong>
                {l.email}
              </div>
              <div className="card-text">
                <strong>Niveau:</strong> {l.niveau}
              </div>
            </div>
            <div className="buttons">
              <button
                className="btn btn-outline-primary button"
                onClick={() => handleShow(l)}
              >
                Afficher
              </button>
              <Link
                to={`/modifier/${l.id}`}
                className="btn btn-outline-success button"
              >
                Modifier
              </Link>
              <button
                className="btn btn-outline-danger button"
                onClick={() => {
                  if (
                    window.confirm(
                      `Vous êtes sûr de vouloir supprimer le stagiaire ${l.nom} ?`
                    )
                  )
                    handleDelete(l.id);
                }}
              >
                Supprimer
              </button>
            </div>
          </div>
        </div>
      ))}

      <ExModal
        show={show}
        handleClose={handleClose}
        stagiaire={selectedStagiaire}
      />
    </>
  );
};

export default List;
