import { useEffect, useState } from "react"

const App=()=>{

    const [nom,setNom]= useState('');
    const [age,setAge]= useState(0);
    const [prenom,setPrenom]= useState('');
    const [mess,setMess]=useState('');

    useEffect(()=>{

    },[nom,age,prenom])
    return(
        <>
        nom: <input type="text" />
        prenom: <input type="text" />
        age: <input type="number"/>
        <h1>Salutation</h1>
        <p>{mess} </p>
        </>
    )
}