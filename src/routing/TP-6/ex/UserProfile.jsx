import { useParams } from "react-router-dom";
 export default function UserProfile() {
 const { id } = useParams();
 return (
 <div>
 <h2>Profil de l'utilisateur {id}</h2>
 </div>
 );
 }