import { useSelector } from "react-redux";
import Counter from "./Counter";

export default function App() {
  const value = useSelector((state) => state.counter.value);

  return (
    <div>
      <p style={{fontSize:'30px'}}>valeur: {value}</p>
      <Counter></Counter>
    </div>
  );
}
