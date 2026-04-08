import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

export default function AdminAnns() {
  const annonces = useSelector((state) => state.ads.annonces);

  return (
    <table>
      <thead>
        <tr>
          <th>email</th>
          <th>ville</th>
          <th>CodePostal</th>
          <th>Détails</th>
        </tr>
      </thead>
      <tbody>
        {annonces.map((a) => (
          <tr key={a.id}>
            <td>{a.email}</td>
            <td>{a.ville}</td>
            <td>{a.codepostal}</td>
            <td>
              <Link to={`/details/${a.id}`}>Détails...</Link>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
