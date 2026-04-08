export default function ListFilm({list_film}) {
  return (
    <>
      <h1>Liste Des Films</h1>
      {list_film.length === 0 && <p>Aucun film trouvé</p>}
      {list_film.map(f=>(
        <div className="py-2 px-3 bg-color-light" key={f.id}>
            <h4>{f.titre}</h4>
            <div>Réalisateur: {f.realisateur}</div>
            <div>Année :{f.annee}</div>
        </div>
      ))}
    </>
  );
}