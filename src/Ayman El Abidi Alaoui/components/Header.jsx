import { Link } from "react-router-dom";

export default function Header() {
  return (
    <nav className="navbar navbar-dark bg-primary px-3">
      <Link to="/" className="text-white text-decoration-none">
        <h3 className="mb-0">École Excellence</h3>
      </Link>
    </nav>
  );
}
