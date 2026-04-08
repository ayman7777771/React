export default function Voiture(voiture,supprimer){
  return (
    <tr>
      <td>{voiture.id}</td>
      <td>{voiture.Marque}</td>
      <td>{voiture.TypeCarburant}</td>
      <td>{voiture.PrixLocation}</td>
      <td><img src={voiture.imag} alt="" /></td>
      <td><button onClick={()=>supprimer(voiture.id)}></button></td>
    </tr>
  );
};
