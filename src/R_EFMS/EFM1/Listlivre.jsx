import { useSelector } from "react-redux";
import LivreCrd from "./livreCrd";
import { useEffect, useState } from "react";
import axios from "axios";
export default function Listlivre() {
  const [data, setData] = useState([]);
  const listL = useSelector((st) => st.livre.List);
  // useEffect(()=>{
  //   fetch("https://disease.sh/v3/covid-19/countries").then(res=>res.json())
  //   .then(result=>setData(result))
  // }, []);
  useEffect(()=>{
    async function fetchdt(){
      const res=await axios.get("https://disease.sh/v3/covid-19/countries");
      setData(res.data);
    }
    fetchdt();
  },[]);
  return (
    <div>
      {listL.map((l) => (
        <LivreCrd key={l.id} book={l}></LivreCrd>
      ))}
    </div>
  );
}