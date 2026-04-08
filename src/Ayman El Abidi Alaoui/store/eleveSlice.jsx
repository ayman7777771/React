import { createSlice } from "@reduxjs/toolkit";
import initialData from "../data";

const eleveSlice = createSlice({
  name: "eleve",
  initialState: initialData,
  reducers: {
    supprimerEleve: (state, action) => {
      return state.filter(e => e.id !== action.payload);
    },
    ajouterPaiement: (state, action) => {
      const eleve = state.find(e => e.id === action.payload.id);
      if (eleve) {
        eleve.paiements.push({
          id: Date.now(), // أو أي طريقة لتوليد id
          mois: action.payload.mois,
          montant: action.payload.montant,
          datePaiement: action.payload.datePaiement || new Date().toLocaleDateString(),
        });
      }
    },
  },
});

export const { supprimerEleve, ajouterPaiement } = eleveSlice.actions;
export default eleveSlice.reducer;
