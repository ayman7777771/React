import { Navbar, Nav, Form, FormControl, Container } from "react-bootstrap";
import { Link } from "react-router-dom";
export default function MNavbar({ onSearch }) {
  return (
    <Navbar bg="light" expand="lg" className="py-3 px-3 px-lg-2 navbar">
      <Container fluid>
        <Navbar.Brand as={Link} to="/" className="me-0 me-lg-4 text-dark" style={{ cursor: "pointer" }}>
         <img src="/ofpptIcon.webp" alt="" className="img"/> Redux <strong>CRUD APP</strong>
        </Navbar.Brand>

        <Form className="d-lg-none mx-auto me-md-3">
          <FormControl
            type="search"
            placeholder="Search..."
            style={{ minWidth: "150px" }}
            onChange={(e) => onSearch && onSearch(e.target.value)}
          />
        </Form>

        <Navbar.Toggle  />

        <Navbar.Collapse>
          <Nav className="me-auto mb-2 mb-lg-0 nav-links">
            <Link to="/" className="nav-link text-dark">Home</Link>
            <Link to="/liste" className="nav-link text-dark">Liste</Link>
            <Link to="/ajouter" className="nav-link text-dark">Ajouter</Link>
          </Nav>

          <Form className="d-none d-lg-flex ms-auto w-50">
            <FormControl
              type="search"
              placeholder="Search..."
              onChange={(e) => onSearch && onSearch(e.target.value)}
            />
          </Form>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
