import "./ts.css";

export default function St({ st }) {
  return (
    <>
      <div className="crd">
        <div>
          <img src={st.image} alt="" className="img" />
        </div>
        <div className="nom">{st.nom}</div>
      </div>
    </>
  );
}
