// Question.js
import React, { useState } from "react";
export default function Question({ question }) {
  const [selected, setSelected] = useState(null);
  return (
    <>
      <h1 style={{ textAlign: "center" }}>{question.enoncé}</h1>
      <div>
        {question.options.map((opt, id) => (
          <button
          disabled={selected}
            key={id}
            onClick={() => {
              setSelected(opt);
            }}
          >
            {opt}
          </button>
        ))}
      </div>
      {selected !== null && (
        <p
          style={{
            color: selected === question.réponseCorrect ? "green" : "red",
          }}
        >
          {selected === question.réponseCorrect
            ? `${selected} est une bonne réponse`
            : `${selected} est une mauvaise réponse`}
        </p>
      )}
    </>
  );
}
