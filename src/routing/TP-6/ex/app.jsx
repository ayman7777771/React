import { Link, Route, Routes} from "react-router-dom";
 import Home from "./Home";
 import About from "./About";
 import Contact from "./Contact";
 import UserProfile from "./UserProfile";
 export default function App() {
 return (
 <div>
 <ul className="">
 <li><Link to="/">Home</Link></li>
 <li><Link to="/about">About</Link></li>
 <li><Link to="/contact">Contact</Link></li>
 <li><Link to="/user/: idj">Profil de l'utilisateur 123</Link></li>
 </ul>
 <div className="container border">
 <Routes>
 <Route path="/" element={<Home />}></Route>
 <Route path="/about" element={<About />}></Route>
 <Route path="/contact" element={<Contact />}></Route>
 <Route path="/user/:id" element={<UserProfile />}></Route>
 </Routes>
 </div>
 </div>
 );
 }