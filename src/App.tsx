import { useEffect } from "react";
import api from "./api/api.ts"; 

function App() {
  useEffect(() => {
    api.get("/health")
      .then(res => {
        console.log("Resposta do backend:", res.data);
      })
      .catch(err => {
        console.error("Erro ao chamar backend:", err);
      });
  }, []);

  return <h1>Frontend rodando</h1>;
}

export default App;