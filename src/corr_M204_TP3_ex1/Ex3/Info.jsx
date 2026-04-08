const Info = ({ nom="", code=0 }) => {
  return (
    <div style={{ fontWeight: "bold" }}>
      Responsable connecté: {nom}
      <br />
      Code: {code}
    </div>
  );
};

export default Info;
