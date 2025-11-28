import React, { useContext } from "react";
import Kerdes from "./Kerdes";
import { KerdesekContext } from "../../contexts/KerdesekContext";

export default function Kerdesek() {
  const { kerdesekLista,loading, pont } = useContext(KerdesekContext);
   if (loading) {
    return <div>Betöltés folyamatban...</div>;
  }
  if (!kerdesekLista || kerdesekLista.length === 0) {
    return <div>Nincsenek kérdések.</div>;
  }
return (
    <div className="">
      <h2>Kérdések</h2> 
      <p>Elért pontszám: {pont}</p>
      <div className="card">
      {kerdesekLista.map((kerdes) => (
        <Kerdes key={kerdes.id} kerdes={kerdes} />
      ))}
      </div>
    </div>
  );
}