import Header from "./Header";
import ListSt from "./ListSt";
import Addst from "./Addst";
import Details from "./Details";
import { BrowserRouter, Routes, Route } from "react-router-dom";

export default function App() {
  return (
    <BrowserRouter>
      <Header></Header>
      <Routes>
        <Route path="/" element={<ListSt></ListSt>}/>
        <Route path="/Addst" element={<Addst></Addst>}></Route>
        <Route path={`./detail/:nom`} element={<Details></Details>}></Route>
      </Routes>
    </BrowserRouter>
  );
}
