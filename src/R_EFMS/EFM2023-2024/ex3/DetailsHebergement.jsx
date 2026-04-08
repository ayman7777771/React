import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
const DetailsHebergement = () => {
  const { idHotel } = useParams();
  const List = useSelector((st) => st.hotel.initState.db);
  const hotel = List.find((h) => h.IDHotel == Number(idHotel));
  return (
    <div>
      <h1>Détails de l'hébergement</h1>
      <img src={h?.Images} alt="" style={{ width: "300px" }} />
      <h2>{h?.Nom_Hotel}</h2>
      <p>Ville: {h?.Ville}</p>
      <p>Description: {h?.Description}</p>
      <p>Likes: {h?.Like}</p>
      <p>Commentaires: {h?.Commentaires}</p>
    </div>
  );
};
export default DetailsHebergement;
