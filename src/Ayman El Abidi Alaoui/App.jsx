import Header from "./components/Header";
import AjoutPaiement from "./components/AjoutPaiment";
import ListeEleves from "./components/ListeEleves";
import DetailsEleve from "./components/DetailsEleve";
import { Route, Routes, BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import store from "./store/store";

export default function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<ListeEleves />} />
          <Route path="/eleve/:id" element={<DetailsEleve />} />
          <Route path="/eleve/:id/ajouter-paiement" element={<AjoutPaiement />} />
        </Routes>
      </BrowserRouter> 
    </Provider>
  );
}
