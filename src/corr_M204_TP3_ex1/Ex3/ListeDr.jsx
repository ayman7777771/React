const ListeDr = ({ texte, elements }) => {
  return (
    <div className="listeDr">
      <label htmlFor="listeDr">{texte}</label>
      <select name="" id="listeDr">
        {elements.map((element, index) => (
          <option key={index}>{element}</option>
        ))}
      </select>
    </div>
  );
};
export default ListeDr;
