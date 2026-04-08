import { useSelector, useDispatch } from "react-redux";
import { add, subtract, Mult, Div } from "./Featchers/calcs/calc";
import { useState } from "react";
export default function App() {
  const [firstNumberIn, setFirstNumberIn] = useState(null);
  const [secondNumberIn, setSecondNumberIn] = useState(null);
  const resultS = useSelector((state) => {
    return state.calc.result;
  });
  console.log("aaaa:", resultS);
  const dispatch = useDispatch();

  function handleSum() {
    dispatch(
      add({
        firstNmI: firstNumberIn,
        secondNmI: secondNumberIn,
      })
    );
  }
  function handleSub() {
    dispatch(
      subtract({
        firstNmI: firstNumberIn,
        secondNmI: secondNumberIn,
      })
    );
  }
  function handleMult(){
    dispatch(
      Mult({
        firstNmI: firstNumberIn,
        secondNmI: secondNumberIn,
      })
    );
  }
  function handleDiv(){
    dispatch(
      Div({
        firstNmI: firstNumberIn,
        secondNmI: secondNumberIn,
      }) 
    );
  }
  return (
    <>
      <div
        className="container mt-5 p-4"
        style={{
          maxWidth: "400px",
          border: "1px solid #abcde3ff",
          borderRadius: "12px",
          boxShadow: "0 5px 11px rgba(0,0,0,0.1)",
          backgroundColor: "#f8f9fa",
        }}
      >
        <h1 className="text-center mb-4" style={{ color: "#343a40" }}>
          Simple Calculator
        </h1>

        <div className="mb-3">
          <label className="form-label">First Number:</label>
          <input
            type="number"
            value={firstNumberIn || ""}
            onChange={(e) => setFirstNumberIn(Number(e.target.value))}
            className="form-control"
            placeholder="Enter first number"
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Second Number:</label>
          <input
            type="number"
            value={secondNumberIn || ""}
            onChange={(e) => setSecondNumberIn(Number(e.target.value))}
            className="form-control"
            placeholder="Enter second number"
          />
        </div>
        <div
          className="text-center mt-3"
          style={{ fontSize: "1.5rem", color: "#495057", fontWeight: "500" }}
        >
          <button onClick={handleSum} className="btn btn-primary w-100 me-2">+</button>
          <button onClick={handleSub} className="btn btn-danger w-100 me-2">-</button>
          <button onClick={handleMult} className="btn btn-success w-100 me-2">*</button>
          <button onClick={handleDiv} className="btn btn-warning w-100">/</button>
          <h2 style={{marginTop:'11px'}}>Result: {resultS} </h2>
        </div>
      </div>
    </>
  );
}
