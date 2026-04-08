const Tableau = ({ listeTaches }) => {

  const totalDurée = listeTaches.reduce(
    (result, tache) => result + tache.Durée,
    0
  );
  
  return (
    <>
      <table className="tableau">
        <thead>
          <tr>
            <th>Code Tâche</th>
            <th>Date Tâche</th>
            <th>Résumé Tâche</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {listeTaches.map((tache, i) => (
            <tr>
              <td>{tache.Code}</td>
              <td>{tache.Date}</td>
              <td>{tache.Resumé}</td>
              <td>
                <a href="#">Détails</a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>Total des heures de travail: {totalDurée} heures</p>
    </>
  );
};
export default Tableau;
