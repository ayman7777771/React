import { createSlice } from "@reduxjs/toolkit";
const initState = {
  db: [
    {
      IdHotel: "Farah Inn",
      Nom_Hotel: "Farah Inn",
      Description: "Situé à Ifrane dans la région moyen atlas...",
      Ville: "Ifrane",
      Images: "farah1.jpg",
      Commentaires: ["trop loin du centre-ville", "l'accueil top"],
      Like: 90,
      Dislike: 5,
    },
  ],
};
const hotelSlice = createSlice({
  name: "hotel",
  initialState: { initState },
  reducers: {
    AddComment: (st, action) => {
      const { IdHotel, text } = action.payload;
      const hotel = st.initState.db.find((h) => h.IdHotel === IdHotel);
      if (hotel) {
        hotel.Commentaires.unshift(text);
      }
    },
    // AddComment: (st, action) => {
    //   const { idHotel, text } = action.payload;

    //   st.db = st.db.map((hotel) =>
    //     hotel.IdHotel === idHotel
    //       ? { ...hotel, Commentaires: [text, ...hotel.Commentaires] }
    //       : // or
    //         // Commentaires.unshift(text);
    //         hotel,
    //   );
    // },

    AddLike: (st, action) => {
      //   st.initState = st.initState.map((h) =>
      //     h.id === action.payload ? { ...h, Like: h.Like + 1 }: h,
      //   );
      const found = st.initState.db.find((h) => h.id === action.payload);
      if (found) found.Like++;
    },
  },
});
export const { AddComment, AddLike } = hotelSlice.actions;
export default hotelSlice.reducer;
