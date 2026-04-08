export default function NavBar() {
  return (
    <nav
      style={{
        backgroundColor: "blue",
        display: "flex",
        justifyContent: "space-between",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
        <h3>HAJZ.ma</h3>
        <Link to="/hebergements" style={{ textDecoration: "none" }}>
          Hébergement
        </Link>
        <Link to="/voiture" style={{ textDecoration: "none" }}>
          Voitures
        </Link>
      </div>
      <div style={{ marginRight: 9 }}>
        <button style={{ backgroundColor: "white", color: "black" }}>
          S'inscrire
        </button>
        <button style={{ backgroundColor: "white", color: "black" }}>
          Se connecter
        </button>
      </div>
    </nav>
  );
}
