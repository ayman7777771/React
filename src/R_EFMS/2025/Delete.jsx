import { useDispatch } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import { deleteAnnonce } from "./adsSlice";

export default function DeleteAnn() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleDelete = () => {
    if (window.confirm("Voulez-vous vraiment supprimer cette annonce ?")) {
      dispatch(deleteAnnonce(parseInt(id)));
      navigate("/admin"); // العودة لجدول الإدارة
    }
  };

  return (
    <div>
      <h3>Supprimer l'annonce n° {id}</h3>
      <p>Confirmez-vous la suppression définitive ?</p>
      <button onClick={handleDelete}>Supprimer</button>
      <button onClick={() => navigate(-1)}>Annuler</button>
    </div>
  );
}