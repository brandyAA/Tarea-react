import { useState } from "react";

function Sumadora() {
  const [n1, setN1] = useState("");
  const [n2, setN2] = useState("");
  const [resultado, setResultado] = useState("");

  const sumar = () => {
    setResultado(Number(n1) + Number(n2));
  };

  return (
    <div className="card-custom">
  
      <h1 className="titulo">
        Sumadora
      </h1>
  
      <input
        type="number"
        className="form-control mb-3"
        placeholder="Número 1"
        onChange={(e) => setN1(e.target.value)}
      />
  
      <input
        type="number"
        className="form-control mb-3"
        placeholder="Número 2"
        onChange={(e) => setN2(e.target.value)}
      />
  
      <button
        className="btn btn-primary"
        onClick={sumar}
      >
        Sumar
      </button>
  
      <div className="resultado">
        Resultado: {resultado}
      </div>
  
    </div>
  );
}

export default Sumadora;