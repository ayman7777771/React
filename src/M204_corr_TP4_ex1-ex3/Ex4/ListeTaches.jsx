import CTache from "./CTache";

export default function ListeTaches({ listeT, handleModif, handleSupp  }) {
  return (
    <div>
      <ul>
        {listeT.map((t) => (
          <CTache tache={t} key={t.id} handleModif={handleModif} handleSupp={handleSupp} ></CTache>
        ))}
      </ul>
    </div>
  );
}
