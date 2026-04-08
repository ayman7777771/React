import { useState } from "react";

const ListPersonnel = ({ list }) => {
  const [index, setIndex] = useState(0);
  const [matricule, setMatricule] = useState("");

  function suivant() {
    if (index != list.length - 1) setIndex(index + 1);
  }
  function precedant() {
    if (index != 0) setIndex(index - 1);
  }

  function rechercher() {
    console.log(matricule);
    // 1200==="1200"
    const indiceTrouvé = list.findIndex((pers) => pers.Matricule === matricule);
    console.log("indice : " + indiceTrouvé);
    setIndex(indiceTrouvé); // même dans le cas où il ne trouve pas le matricule (dans ce cas index va prendre la valeur -1)
  }
  return (
    <div>
      {/* Choisissez un matricule:
      <select name="" id="" onChange={(e) => setIndex(e.target.value)}>
        {list.map((pers, i) => (
          <option key={pers.Matricule} value={i}>
            {pers.Matricule}
          </option>
        ))}
      </select> */}
      <div>
        Saisissez le matricule:
        <input
          type="text"
          onChange={(e) => setMatricule(Number(e.target.value))}
        />
        <button onClick={rechercher}>Rechercher</button>
      </div>
{
  index<0? <p>Aucun matricule n'est trouvé!</p> : 
   <div>
        <br />
        Matricule : {list[index].Matricule}
        <br />
        Nom : {list[index].Nom}
        <br />
        Prenom : {list[index].Prenom}
        <br />
        Service : {list[index].Service}
        <br />
        <div>
          <button onClick={() => setIndex(0)} disabled={index === 0}>
            Premier
          </button>
          <button onClick={() => precedant()}>Precedant</button>
          <button onClick={() => suivant()}>suivant</button>
          <button
            onClick={() => setIndex(list.length - 1)}
            disabled={list.length - 1 === index}
          >
            dernier
          </button>
        </div>
</div>
}
     
      
    </div>
  );
};
export default ListPersonnel;
