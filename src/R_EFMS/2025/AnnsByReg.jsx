import { useState } from "react";
import { useSelector } from "react-redux";

export default function AnnsByReg() {
  const regs = useSelector((st) => st.ads.regions);
  const annonces = useSelector((st) => st.ads.annonces);
  const [reg, setReg] = useState("");

  const annonce = annonces.filter((a) => a.regid == reg);
  return (
    <>
      <select name="" id="" onChange={(e) => setReg(e.target.value)}>
        {regs.map((r) => (
          <option value={r.regid} key={r.regid}>
            {r.regnom}
          </option>
        ))}
      </select>
      <div>
        {annonce.map((a, i) => {
          return (
            <div key={i}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <div>
                  {a.ville}({a.codepostal})
                </div>
                <hr />
                <div>{a.email}</div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
