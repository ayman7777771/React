import "./Liste.css";

export default function Liste({ tabEtudiant }) {
  return (
    <table className="liste">
      <thead>
        <tr>
          <th>Id</th>
          <th>Nom</th>
          <th>Note</th>
        </tr>
      </thead>
      <tbody>
        {tabEtudiant.map((etudiant, i) => (
          <tr key={i}>
            <td>{etudiant.id}</td>
            <td>{etudiant.nom}</td>
            <td>{etudiant.note}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
