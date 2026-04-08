export default function Connexion(List) {
  const [identifiant, setIdentifiant] = useState("");
  const [Mot, setMot] = useState("");
  function handleSubmit(e) {
    e.preventDefault();
   
  }
  return (
    <>

          <h1 style={{ textAlign: "center" }}>Connexion</h1>
          <form action="" onSubmit={handleSubmit}>
            <label htmlFor="">L'identifiant</label>
            <input
              type="text"
              onChange={(e) => setIdentifiant(e.target.value)}
            />
            <br />
            <label htmlFor="">Mot de passe</label>
            <input type="password" onChange={(e) => setMot(e.target.value)} />
            <br />
            <input type="submit" value="" />
          </form>
          <div> {List.map((L) => {
        identifiant!==L?? <p>votre identifiant est incorrect</p>        
        })};
    </div>
    </> 
  );
}
