import { useSelector, useDispatch } from "react-redux";
import { incrementLike } from "./booksReducer";
const livreCrd = ({ book }) => {
  const disp = useDispatch();
  return (
    <div className="card" style={{ width: "18rem" }}>
      <img src={book.image} className="card-img-top" alt={book.title} />
      <div className="card-body">
        <h5 className="card-title">{book.title}</h5>
        <p className="card-text">Edition: {book.edition}</p>
        <button
          className="btn btn-outline-primary w-100"
          onClick={() => disp(incrementLike(book.id))}
        >
          Like
        </button>
      </div>
    </div>
  );
};
export default livreCrd;
