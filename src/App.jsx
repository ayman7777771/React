import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function Header1(props) {
  return (
    <header
      style={{
        backgroundColor: props.color,
        padding: "20px",
        textAlign: "center",
        borderRadius: "10px",
        color: "white",
        marginBottom: "10px",
      }}
    >
      <h1>{props.title}</h1>
    </header>
  );
}

function Header2({ title, color }) {
  return (
    <header
      style={{
        backgroundColor: color,
        padding: "20px",
        textAlign: "center",
        borderRadius: "10px",
        color: "white",
      }}
    >
      <h1>{title}</h1>
    </header>
  );
}

function App() {
  return (
    <>
      <Header1 title="Bienvenue" color="teal" />
      <Header2 title="Bienvenue" color="darkorange" />
    </>
  );
}

export default App;
