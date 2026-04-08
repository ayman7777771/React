import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchStagiares = createAsyncThunk(
  "fStagiaires",
  async function getData() {
    const res = await axios.get(" http://localhost:5000/stagiaires");
    console.log("Data from server:", res.data);
    return res.data;
  }
);
export const createStagaire = createAsyncThunk(
  "cStagaire",
  async function addData(data) {
    const res = await axios.post(
      " http://localhost:5000/stagiaires ",
      data
    );
    return res.data;
  }
);
export const updateStagaire = createAsyncThunk(
  "uStagaire",
  async (data) =>
    (
      await axios.put(
        ` http://localhost:5000/stagiaires /${data.id}`,
        data
      )
    ).data
);
export const deleteStagaire = createAsyncThunk("dStagaire", async (id) => {
  await axios.delete(
    ` http://localhost:5000/stagiaires/${id}`
  );
  return id;
});
