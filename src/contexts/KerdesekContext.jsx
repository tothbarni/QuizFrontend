import axios from "axios";
import { createContext, useState, useEffect } from "react";

export const KerdesekContext = createContext();

export function KerdesekProvider({ children }) {
  const [kerdesekLista, setKerdesekLista] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pont, setPont] = useState(0);

  function valaszokKeverese(lista) {
    const kevertLista = lista.map((kerdes) => {
      return {
        ...kerdes,
        answers: [...kerdes.answers].sort(() => Math.random() - 0.5),
      };
    });

    setKerdesekLista(kevertLista);
  }
  function postPontom(userobj) {
    //post kérés
  }
  function getKerdesek() {
    axios
      .get("http://127.0.0.1:8000/api/questions")
      .then(function (response) {
        valaszokKeverese(response.data);
      })
      .catch(function (error) {
        // handle error
        console.log(error);
      })
      .finally(function () {
        // always executed
        setLoading(false);
      });
  }
  useEffect(() => {
    getKerdesek();
  }, []);

  return (
    <KerdesekContext.Provider
      value={{ kerdesekLista, loading, pont, setPont, postPontom }}
    >
      {children}
    </KerdesekContext.Provider>
  );
}
