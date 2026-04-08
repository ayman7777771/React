import { useDispatch, useSelector } from "react-redux";
import { AddComment, AddLike } from "./hotelSlice";
import { Link } from "react-bootstrap-icons";
import { Link } from "react-router-dom";
import { useState } from "react";

export default function Hebergements() {
  const list = useSelector((st) => st.hotel.initState);
  const disp = useDispatch();
  const [showForm, setShowForm] = useState(false);
  const [commentText, setCommentText] = useState("");

  return (
    <>
      <div>
        {list.map((h) => (
          <div className="card">
            <Link to={`/ Hébergements/Hébergement/${h.IdHotel}`}>
              <img src={h.Images} alt="" />
            </Link>
            <div>
              <div>{h.Nom_Hotel}</div>
              <div>{h.Commentaires}</div>
              <button onClick={() => setShowForm(!showForm)}>+</button>
              {showForm && (
                <div className="mini-form">
                  <textarea
                    type="text"
                    onChange={(e) => setCommentText(e.target.value)}
                  />
                  <button
                    onClick={() => {
                      disp(
                        AddComment({ IdHotel: h.IdHotel, text: commentText }),
                      );
                      setShowForm(false);
                      setCommentText("");
                    }}
                  >
                    Add
                  </button>
                </div>
              )}
            </div>
            <div>{h.Description}</div>
            <div>{h.Ville}</div>
            <button onClick={() => disp(AddLike(h.IdHotel))}>
              Like({h.Like})
            </button>
            |<button>Dislike</button>
          </div>
        ))}
      </div>
    </>
  );
}
