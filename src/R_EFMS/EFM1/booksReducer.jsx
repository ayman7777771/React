import { createSlice } from "@reduxjs/toolkit";

const booksReducer = createSlice({
  name: "books",
  initialState: {
    List: [
      {
        id: 1,
        titre: "RESTful Java Web Services",
        auteur: "David Lu",
        edition: "Packt",
        likes: 0,
      },
      {
        id: 2,
        titre: "REST API Development with Node.js",
        auteur: "Fernando Daglio",
        edition: "Apress",
        likes: 0,
      },
      {
        id: 3,
        titre: "RESTful Web Services Cookbook",
        auteur: "Subbu ALLamarju",
        edition: "OREILLY",
        likes: 0,
      },
    ],
  },
  reducers:{
    incrementLike:(st,action)=>{
        const book=st.List.find(l=>l.id===action.payload);
        if (book){
            book.likes++;
        }
    }
  }
});
export const{incrementLike}=booksReducer.actions;
export default booksReducer.reducer;