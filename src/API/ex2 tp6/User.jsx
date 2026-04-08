export default function User({ utilisateur, chargerPosts }) {
  return (
   
        <>
      <h4>
        Nom: {utilisateur.name} {utilisateur.username}
      </h4>
      <p>
        Email : {utilisateur.email} <br />
        Ville: {utilisateur.address.city}, Rue: {utilisateur.address.street}
      </p>
      <button onClick={() => chargerPosts(utilisateur.id)}>Posts</button>
    </>
   
  );
}
