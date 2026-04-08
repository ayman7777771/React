export default function CTache({ tache, handleModif, handleSupp }) {
  return (
    <li className="d-flex gap-3 p-0">
      <input
        type="checkbox"
        defaultChecked={tache.terminee}
        onChange={(e) => handleModif(e.target.checked, tache.id)}
      />
      <span>{tache.description}</span>
      <button className="btn btn-danger" onClick={() => handleSupp(tache)}>
        X
      </button>
    </li>
  );
}
