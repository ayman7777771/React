import { Modal, Button } from "react-bootstrap";
import "./style.css"
export default function ExModal({ show, handleClose, stagiaire }) {
  if (!stagiaire) return null;

  return (
    <Modal show={show} onHide={handleClose} className="custom-modal">
      <Modal.Header closeButton>
        <img
          src="iconProfile.webp"
          alt="Profile"
          style={{ width: "40px", height: "40px", borderRadius: "50%", marginRight: "10px" }}
        />
        <Modal.Title>{stagiaire.nom}</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <p>
          <strong>Email:</strong> {stagiaire.email}
        </p>
        <p>
          <strong>Niveau:</strong> {stagiaire.niveau}
        </p>
        <p>
          <strong>Téléphone:</strong> {stagiaire.telephone}
        </p>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose} className="btn btn-danger">
          Fermer
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
